import { defineStore } from "pinia";
import type {
  FilterConfig,
  SortConfig,
  Loan,
  PaginationConfig,
} from "../types/loan";

export const useLoanStore = defineStore("loanDataStore", {
  state: () => ({
    allLoans: [] as Loan[],
    loadedLoans: [] as Loan[],
    isLoading: false,
    sortedLoans: null as SortConfig | null,
    filteredLoans: {
      searchTerm: "",
      status: "All",
      minAmount: null as number | null,
      maxAmount: null as number | null,
      startDate: null,
      endDate: null,
    } as FilterConfig,
    pagination: {
      currentPage: 1,
      pageSize: 25,
    } as PaginationConfig,
  }),

  getters: {
    filteredAndSortedLoans: (state): Loan[] => {
      let result = [...state.allLoans];

      if (state.filteredLoans.searchTerm) {
        const search = state.filteredLoans.searchTerm.toLowerCase().trim();
        result = result.filter((loan) =>
          loan.borrowerName.toLowerCase().includes(search)
        );
      }

      if (state.filteredLoans.status !== "All") {
        result = result.filter(
          (loan) => loan.status === state.filteredLoans.status
        );
      }

      if (
        state.filteredLoans.minAmount !== null &&
        state.filteredLoans.minAmount !== undefined
      ) {
        result = result.filter(
          (loan) => loan.amount >= state.filteredLoans.minAmount!
        );
      }

      if (
        state.filteredLoans.maxAmount !== null &&
        state.filteredLoans.maxAmount !== undefined
      ) {
        result = result.filter(
          (loan) => loan.amount <= state.filteredLoans.maxAmount!
        );
      }
      if (state.filteredLoans.startDate) {
        const startDate = new Date(state.filteredLoans.startDate);
        startDate.setHours(0, 0, 0, 0);
        result = result.filter((loan) => {
          const loanDate = new Date(loan.closeDate);
          loanDate.setHours(0, 0, 0, 0);
          return loanDate >= startDate;
        });
      }

      if (state.filteredLoans.endDate) {
        const endDate = new Date(state.filteredLoans.endDate);
        endDate.setHours(23, 59, 59, 999);
        result = result.filter((loan) => {
          const loanDate = new Date(loan.closeDate);
          loanDate.setHours(0, 0, 0, 0);
          return loanDate <= endDate;
        });
      }

      if (state.sortedLoans) {
        const { key, direction } = state.sortedLoans;
        result.sort((a, b) => {
          const valueA = a[key];
          const valueB = b[key];

          let comparisonValue = 0;

          if (typeof valueA === "string" && typeof valueB === "string") {
            comparisonValue = valueA.localeCompare(valueB);
          } else if (typeof valueA === "number" && typeof valueB === "number") {
            comparisonValue = valueA - valueB;
          } else {
            const strA = String(valueA);
            const strB = String(valueB);
            comparisonValue = strA.localeCompare(strB);
          }

          return direction === "asc" ? comparisonValue : -comparisonValue;
        });
      }

      return result;
    },

    totalFilteredCount(): number {
      return this.filteredAndSortedLoans.length;
    },

    hasMoreData(): boolean {
      const currentlyLoaded =
        this.pagination.currentPage * this.pagination.pageSize;
      return currentlyLoaded < this.filteredAndSortedLoans.length;
    },

    updatedLoansData(): Loan[] {
      return this.filteredAndSortedLoans;
    },
  },

  actions: {
    setLoans(loans: Loan[]) {
      this.allLoans = [...loans];
      this.resetPagination();
      this.loadInitialData();
    },

    resetPagination() {
      this.pagination.currentPage = 1;
      this.loadedLoans = [];
    },

    loadInitialData() {
      const pageSize = this.pagination.pageSize;
      const initialData = this.filteredAndSortedLoans.slice(0, pageSize);
      this.loadedLoans = [...initialData];
      this.pagination.currentPage = 1;
    },

    async loadNextPage() {
      if (this.isLoading || !this.hasMoreData) return;

      this.isLoading = true;

      await new Promise((resolve) => setTimeout(resolve, 300));

      const startIndex = this.loadedLoans.length;
      const endIndex = startIndex + this.pagination.pageSize;

      const nextPageData = this.filteredAndSortedLoans.slice(
        startIndex,
        endIndex
      );

      if (nextPageData.length > 0) {
        this.loadedLoans = [...this.loadedLoans, ...nextPageData];
        this.pagination.currentPage++;
      }

      this.isLoading = false;
    },

    updateSorting(newSort: SortConfig | null) {
      this.sortedLoans = newSort;
      this.resetPagination();
      this.loadInitialData();
    },

    updateFiltering(newFilter: FilterConfig) {
      this.filteredLoans = {
        searchTerm: newFilter.searchTerm,
        status: newFilter.status,
        minAmount: newFilter.minAmount,
        maxAmount: newFilter.maxAmount,
        startDate: newFilter.startDate,
        endDate: newFilter.endDate
      };
      
      this.resetPagination();
      this.loadInitialData();
    }
,
    updatePagination(size: number) {
      this.pagination.pageSize = size;
      this.resetPagination();
      this.loadInitialData();
    },

    clearFilters() {
      this.filteredLoans = {
        searchTerm: "",
        status: "All",
        maxAmount: null,
        minAmount: null,
        startDate: null,
        endDate: null,
      };
      this.sortedLoans = null;
      this.resetPagination();
      this.loadInitialData();
    },

    refreshData() {
      this.resetPagination();
      this.loadInitialData();
    },
  },
});

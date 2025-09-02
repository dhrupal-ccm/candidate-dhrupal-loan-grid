<script setup lang="ts">
import { useLoanStore } from "../stores/loanStore";
import Filters from "./Filters.vue";
import InfiniteScrollbar from "./InfiniteScrollbar.vue";
import LoanTableHeader from "./LoanTableHeader.vue";
import LoanTableRow from "./LoanTableRow.vue";
import PageSizeSelector from "./PageSizeSelector.vue";
import LoansDataRaw from '../../data/loans.json';
import type { Loan, FilterConfig } from "../types/loan";
import { onMounted } from "vue";

const LoansData = LoansDataRaw as Loan[];
const loanStore = useLoanStore();

const onLoadMore=()=>{
    loanStore.loadNextPage()
}


const handleFilterUpdate = (filter: FilterConfig) => {
  loanStore.updateFiltering(filter);
};

onMounted(() => {
  if (loanStore.allLoans.length === 0) {
    loanStore.setLoans(LoansData);
  }
});
</script>
<template>
  <div class="loan-table-container">
    <div class="controls-section">
      <div class="filters-container">
        <Filters
          :filter="loanStore.filteredLoans"
          @update-filter="handleFilterUpdate"
          @clear-filter="loanStore.clearFilters"
        />
      </div>
      <div class="pagination-controls">
        <PageSizeSelector
          :page-size="loanStore.pagination.pageSize"
          @update-page-size="loanStore.updatePagination"
        />
      </div>

      
    </div>

    <div class="table-section">
      <div class="table-wrapper">
        <table class="table-style">
          <LoanTableHeader
            :sort-config="loanStore.sortedLoans || null"
            @update-sort="loanStore.updateSorting"
          />
          <tbody>
            <LoanTableRow
              v-for="loan in loanStore.loadedLoans"
              :key="loan.id"
              :loan="loan"
            />
          </tbody>
        </table>
      </div>

      <div v-if="loanStore.isLoading" class="loading-state">
        <div class="loading-spinner"></div>
        <p>Loading more loans...</p>
      </div>

      <div
        v-if="loanStore.loadedLoans.length === 0 && !loanStore.isLoading"
        class="empty-state"
      >
        <h3>No loans found</h3>
        <p>Try adjusting your filters or search criteria</p>
        <button class="btn-primary" @click="loanStore.clearFilters">
          Clear Filters
        </button>
      </div>
    </div>

    <InfiniteScrollbar @load-more="onLoadMore" />
  </div>
</template>

<style scoped lang="css">
.loan-table-container {
  font-family: "Segoe UI", Tahoma, Geneva, Verdana, sans-serif;
  width: 100%;
  overflow-x: auto;
  padding: 10px;
}

.table-wrapper {
  border-radius: 8px;
  overflow: hidden;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.04);
}

.table-style {
  width: 100%;
  border-collapse: collapse;
}

.table-style thead {
  background-color: #000;
  color: white;
}

.loading-state,
.empty-state {
  text-align: center;
  padding: 20px;
  font-size: 14px;
  color: #555;
}

.empty-state button{
    padding: 10px;
    border: none;
    background-color: black;
    color: white;
    font-weight: 600;
    border-radius: 7px;
}

.empty-state button:hover{
    background-color: #363636;
}

.loading-spinner {
  width: 40px;
  height: 40px;
  margin: 0 auto 10px;
  border: 4px solid #ccc;
  border-top-color: #000;
  border-radius: 50%;
  animation: spin 1s linear infinite;
}

@keyframes spin {
  to {
    transform: rotate(360deg);
  }
}

.controls-section {
  display: flex;
  margin-bottom: 12px;
  justify-content: space-between;
  border: 1px solid #f7f6f6;
  padding: 10px;
  border-radius: 8px;
  box-shadow: 0 1px 1px rgba(0, 0, 0, 0.05);
}

.filters-container,
.pagination-controls {
  display: flex;
  align-items: center;
}
</style>

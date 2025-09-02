export type Loan = {
  id: number;
  borrowerName: string;
  amount: number;
  status: LoanStatus;
  closeDate: string;
};

export type LoanStatus = "Pending" | "Approved" | "Rejected";

export type SortDirection = "asc" | "desc" | null;

export type SortConfig = {
  key: keyof Loan;
  direction: SortDirection;
};

export type FilterConfig = {
  searchTerm: string;
  status: LoanStatus | "All";
  minAmount?: number | null;
  maxAmount?: number | null;
  startDate?: string | null;
  endDate?: string | null;
};

export type PaginationConfig = {
  pageSize: number;
  currentPage: number;
};

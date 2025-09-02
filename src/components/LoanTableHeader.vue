<script setup lang="ts">
import type { Loan, SortConfig } from "../types/loan";

const props = defineProps<{ sortConfig: SortConfig | null }>();

const emits = defineEmits<{
  (e: "update-sort", newSort: SortConfig | null): void;
}>();

const toggleSort = (key: keyof Loan) => {
  if (!props.sortConfig || props.sortConfig.key !== key) {
    emits("update-sort", { key, direction: "asc" });
  } else if (props.sortConfig.direction === "asc") {
    emits("update-sort", { key, direction: "desc" });
  } else {
    emits("update-sort", null);
  }
};
</script>
<template>
  <thead class="header">
    <tr>
      <th @click="toggleSort('id')">ID</th>
      <th @click="toggleSort('borrowerName')">Borrower</th>
      <th @click="toggleSort('amount')">Amount</th>
      <th @click="toggleSort('status')">Status</th>
      <th @click="toggleSort('closeDate')">Close Date</th>
    </tr>
  </thead>
</template>
<style scoped>
th {
  text-align: center;
  padding: 22px 42px;
  font-weight: 700;
  cursor: pointer;
  user-select: none;
  border-right: 1px solid white;
}
</style>

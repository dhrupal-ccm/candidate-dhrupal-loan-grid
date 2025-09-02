<script setup lang="ts">
import type { Loan } from "../types/loan";

const props = defineProps<{ loan: Loan }>();
</script>
<template>
  <tr>
    <td>{{ props.loan.id }}</td>
    <td>{{ props.loan.borrowerName }}</td>
    <td>{{ props.loan.amount }}</td>
    <td>{{ props.loan.status }}</td>
    <td>{{ props.loan.closeDate }}</td>
  </tr>
</template>
<style scoped>
tr {
  transition: background 0.2s ease;
}

tr:hover {
  background: rgba(0,0,0,0.05); 
}

td {
  padding: 12px 16px;
  border-bottom: 1px solid #e0e0e0;
  color: #333;
  font-size: 14px;
text-align: center;
}
</style>

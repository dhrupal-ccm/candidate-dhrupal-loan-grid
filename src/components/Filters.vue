<script setup lang="ts">
import { watch, ref, nextTick } from "vue";
import type { FilterConfig } from "../types/loan";

const props = withDefaults(
  defineProps<{
    filter?: FilterConfig;
  }>(),
  {
    filter: () => ({
      status: "All",
      searchTerm: "",
      minAmount: null,
      maxAmount: null,
    }),
  }
);
const emits = defineEmits<{
  (e: "update-filter", newFilter: FilterConfig): void;
  (e: "clear-filter"): void;
}>();

const localFilter = ref<FilterConfig>({
  searchTerm: "",
  status: "All",
  minAmount: null,
  maxAmount: null,
  startDate: null,
  endDate: null,
});
const useMinToggle = ref(false);

function normalizeFilter(f: Partial<FilterConfig>): FilterConfig {
  return {
    searchTerm: f.searchTerm ?? "",
    status: (f.status ?? "All") as ("All" | "Pending" | "Approved" | "Rejected"),
    minAmount: typeof f.minAmount === 'number' ? f.minAmount : null,
    maxAmount: typeof f.maxAmount === 'number' ? f.maxAmount : null,
    startDate: f.startDate || null,
    endDate: f.endDate || null,
  };
}

watch(
  () => props.filter,
  (newFilter) => {
    if (newFilter && JSON.stringify(localFilter.value) !== JSON.stringify(newFilter)) {
      localFilter.value = {
        searchTerm: newFilter.searchTerm ?? "",
        status: newFilter.status ?? "All",
        minAmount: newFilter.minAmount ?? null,
        maxAmount: newFilter.maxAmount ?? null,
        startDate: newFilter.startDate ?? null,
        endDate: newFilter.endDate ?? null
      };
    }
  },
  { deep: true, immediate: true }
);

watch(
  localFilter,
  (newVal) => {
    if (JSON.stringify(newVal) !== JSON.stringify(props.filter)) {
      emits("update-filter", normalizeFilter(newVal));
    }
  },
  { deep: true }
);

const handleClearFilter = () => {
  emits("clear-filter");
};
</script>
<template>
  <div class="filters-container">
    <div class="search-container">
      <input
        type="text"
        placeholder="Search borrowers..."
        v-model="localFilter.searchTerm"
        class="search-input"
      />
    </div>

    <div class="status-filter">
      <label class="filter-label">Status</label>
      <div class="select-wrapper">
        <select v-model="localFilter.status" class="status-select">
          <option value="All">All Status</option>
          <option value="Pending">Pending</option>
          <option value="Approved">Approved</option>
          <option value="Rejected">Rejected</option>
        </select>
      </div>
    </div>

    <div class="min-max-filter">
      <label class="min-label">{{
        useMinToggle ? "Min Amount" : "Max Amount"
      }}</label>
      <label class="switch">
        <input type="checkbox" v-model="useMinToggle" />
        <span class="slider round"></span>
      </label>

      <div class="amount-input-wrapper">
        <input
          v-if="useMinToggle"
          type="number"
          v-model.number="localFilter.minAmount"
          placeholder="Min"
          class="amount-input"
        />
        <input
          v-else
          type="number"
          v-model.number="localFilter.maxAmount"
          placeholder="Max"
          class="amount-input"
        />
      </div>
    </div>

    <div class="date-filter">
      <label>Close Date From</label>
      <input type="date" v-model="localFilter.startDate" class="date-input" />

      <label>To</label>
      <input type="date" v-model="localFilter.endDate" class="date-input" />
    </div>

    <div class="clear-filter">
      <button @click="handleClearFilter">Clear Filters</button>
    </div>
  </div>
</template>

<style scoped>
.filters-container {
  display: flex;
  flex-direction: row;
}

.search-container input {
  padding: 7px;
  border-radius: 8px;
  border: 1px solid #ccc;
}
.status-filter {
  display: flex;
  flex-direction: row;
  gap: 5px;
  margin-left: 12px;
  align-items: center;
}
.status-select {
  padding: 6px 12px;
  border-radius: 8px;
  font-size: 14px;
  border: 1px solid #ccc;
}

option {
  border-radius: 6px;
}
.min-label {
  margin-left: 50px;
}

.switch {
  position: relative;
  display: inline-block;
  width: 60px;
  height: 29px;
}

.switch input {
  opacity: 0;
  width: 0;
  height: 0;
}
.slider {
  position: absolute;
  cursor: pointer;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-color: #ccc;
  -webkit-transition: 0.4s;
  transition: 0.4s;
}

.slider:before {
  position: absolute;
  content: "";
  height: 22px;
  width: 24px;
  left: 4px;
  bottom: 4px;
  background-color: white;
  -webkit-transition: 0.4s;
  transition: 0.4s;
}

input:checked + .slider {
  background-color: black;
}

input:focus + .slider {
  box-shadow: 0 0 1px #2196f3;
}

input:checked + .slider:before {
  -webkit-transform: translateX(26px);
  -ms-transform: translateX(26px);
  transform: translateX(26px);
}

.slider.round {
  border-radius: 34px;
}

.slider.round:before {
  border-radius: 50%;
}

.min-max-filter {
  display: flex;
  align-items: center;
  gap: 10px;
  margin-left: 20px;
}
.amount-input-wrapper {
  margin-left: 10px;
}
.amount-input {
  width: 100px;
  padding: 6px;
  border: 1px solid #ccc;
  border-radius: 6px;
}

.date-filter {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-left: 20px;
}

.date-input {
  padding: 6px;
  border-radius: 6px;
  border: 1px solid #ccc;
}

.clear-filter button {
  border: none;
  padding: 8px;
  background-color: black;
  color: white;
  margin-left: 150px;
  border-radius: 8px;
}

.clear-filter button:hover {
  background-color: #363636;
}
</style>

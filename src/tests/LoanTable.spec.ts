import { describe, it, expect, vi, beforeEach } from "vitest";
import { createPinia, setActivePinia } from "pinia";
import LoanTable from "../components/LoanTable.vue";
import { mount, flushPromises } from "@vue/test-utils";
import { useLoanStore } from "../stores/loanStore";
import LoansDataRaw from "../data/loans_100.json";
import { nextTick } from "vue";

describe("LoanTable.vue", () => {
  beforeEach(() => {
    setActivePinia(createPinia());
    const store = useLoanStore();
    store.setLoans(LoansDataRaw as any);
  });


  it("filters borrower name with search input", async () => {
    const wrapper = mount(LoanTable);
    const store = useLoanStore();

    await wrapper.find("input.search-input").setValue("john");
    await flushPromises();
    expect(
      store.filteredAndSortedLoans.every((l) =>
        l.borrowerName.toLowerCase().includes("john")
      )
    ).toBe(true);

    await wrapper.find("select.status-select").setValue("Approved");
    await flushPromises();
    expect(
      store.filteredAndSortedLoans.every((l) => l.status === "Approved")
    ).toBe(true);
  });

it("triggers loadNextPage when InfiniteScrollbar emits 'load-more'", async () => {
  const wrapper = mount(LoanTable);
  const store = useLoanStore();
  const loadNextPageSpy = vi.spyOn(store, "loadNextPage");

  // Trigger the load-more event on the InfiniteScrollbar component
  const infiniteScrollbar = wrapper.findComponent({ name: "InfiniteScrollbar" });
  await infiniteScrollbar.vm.$emit("load-more");

  expect(loadNextPageSpy).toHaveBeenCalled();
});

it("displays empty state when no loans match filters", async () => {
  const wrapper = mount(LoanTable);
  const store = useLoanStore();

  store.updateFiltering({ searchTerm: "nonexistentname", status: "All", minAmount: null, maxAmount: null });
  await nextTick();

  const emptyState = wrapper.find(".empty-state");
  expect(emptyState.exists()).toBe(true);
  expect(emptyState.text()).toContain("No loans found");
  expect(emptyState.find("button.btn-primary").exists()).toBe(true);
});

it("sorts loans correctly when header is clicked", async () => {
  const wrapper = mount(LoanTable);
  const store = useLoanStore();

  const header = wrapper.findComponent({ name: "LoanTableHeader" });

  await header.vm.$emit("update-sort", { key: "borrowerName", direction: "asc" });
  await nextTick();
  expect(store.loadedLoans).toEqual(
    [...store.loadedLoans].sort((a, b) => a.borrowerName.localeCompare(b.borrowerName))
  );

  await header.vm.$emit("update-sort", { key: "borrowerName", direction: "desc" });
  await nextTick();
  expect(store.loadedLoans).toEqual(
    [...store.loadedLoans].sort((a, b) => b.borrowerName.localeCompare(a.borrowerName))
  );
});

  it("reloads data and updates page when selected PageSize Selector", async () => {
    const wrapper = mount(LoanTable);
    const store = useLoanStore();

    const selector = wrapper.find("select");
    await selector.setValue("25");
    expect(store.pagination.pageSize).toBe(25);
    expect(store.loadedLoans.length).toBeLessThanOrEqual(50);
  });


  it("resets the filters when clicked on 'Reset Filters'", async () => {
    const wrapper = mount(LoanTable);
    const store = useLoanStore();

    await wrapper.find("input.search-input").setValue("john");
    await wrapper.find("select.status-select").setValue("Pending");
    await flushPromises();

    expect(store.filteredLoans.status).toBe("Pending");

    await wrapper.find("button.btn-primary").trigger("click");
    expect(store.filteredLoans.status).toBe("All");
    expect(store.filteredLoans.searchTerm).toBe("");
    expect(store.filteredLoans.minAmount).toBeNull();
    expect(store.filteredLoans.maxAmount).toBeNull();
  });
});

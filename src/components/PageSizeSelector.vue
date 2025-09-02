<script setup lang="ts">
const props = defineProps<{ pageSize: number }>();
const emits = defineEmits<{ (e: "update-page-size", size: number): void }>();

const onChange = (e: Event) => {
  const value = parseInt((e.target as HTMLSelectElement).value);
  emits("update-page-size", value);
};
</script>
<template>
    <div class="page-size-container">
        <select :value="props.pageSize" @change="onChange($event)">
            <option v-for="size in [25, 50, 100]" :key="size" :value="size">
                {{ size }}
            </option>
        </select>
    </div>
</template>
<style scoped>

.page-size-container select{
    padding: 8px;
    border-radius: 8px;
    border: 1px solid #ccc;
    margin-right: 10px;
}
</style>

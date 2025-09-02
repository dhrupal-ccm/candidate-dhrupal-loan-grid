<script setup lang="ts">
import { onMounted, onUnmounted, ref } from "vue";

const emits = defineEmits<{ (e: "load-more"): void }>();

const observer = ref<HTMLDivElement | null>(null);
let io: IntersectionObserver;

onMounted(() => {
  io = new IntersectionObserver((entries) => {
    if (entries[0].isIntersecting) {
      emits("load-more");
    }
  }, {
    rootMargin: '100px' 
  });

  if (observer.value) {
    io.observe(observer.value);
  }
});

onUnmounted(() => {
  if (observer.value) {
    io.unobserve(observer.value);
  }
  if (io) {
    io.disconnect();
  }
});
</script>

<template>
  <div ref="observer" class="infinite-scroll-trigger"></div>
</template>

<style scoped>

</style>


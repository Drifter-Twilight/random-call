<template>
  <a-layout-header class="z-99 absolute left-0 top-0 w-full h-[64px]">
      <img 
         src="@/assets/images/logo.png" 
         @click="!curPath && router.push('/')"
         class="fixed h-[48px] transition-all duration-300 origin-center ease"
         :class="[curPath ? 'top-1/6 2xl:top-1/7 left-1/2 -translate-x-1/2 -translate-y-1/2 scale-200 md:scale-250 xl:scale-300 2xl:scale-400' : 'left-0 top-[32px] -translate-y-1/2 scale-100']">
  </a-layout-header>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useRouter, useRoute } from 'vue-router'

const router = useRouter();
const route = useRoute();
const curPath = computed(() => route.path == '/mode');
</script>

<style scoped>

</style>
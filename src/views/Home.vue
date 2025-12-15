<template>
  <a-row class="h-full">
     <a-col :span="24" class="box-border flex flex-col items-center h-full pt-[64px] px-20 sm:flex-row">
        <Card />
     </a-col>
  </a-row>
</template>

<script setup lang="ts">
import Card from '@/components/Home/Card/index.vue'
</script>

<style scoped>

</style>
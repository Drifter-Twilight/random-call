<template>
  <a-layout class="h-full w-full">
    <Header />

    <a-layout-content class="overflow-hidden h-full w-full">
      <router-view></router-view>
    </a-layout-content>
  </a-layout>
  
</template>

<script setup lang="ts">
import { onMounted, onUnmounted } from 'vue'
import { useRemAdaptive } from '@/composables/useRemAdaptive';
import Header from '@/components/Header.vue'

const {
      screenWidth,
      fontSize,
      init,
      destroy,
      update,
      reset
    } = useRemAdaptive({
      designWidth: 1920,      // 设计稿宽度
      designFontSize: 16,     // 设计稿基准字体大小
      minWidth: 1024,         // 最小宽度限制
      maxWidth: 2560,         // 最大宽度限制
      immediate: true         // 是否立即执行
    });

    // 初始化
    onMounted(() => {
      init();
    });

    // 清理
    onUnmounted(() => {
      destroy();
    });
</script>

<style>

</style>
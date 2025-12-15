<template>
  <div 
     class="box-border flex flex-col items-center w-4/5 sm:flex-row sm:justify-center sm:w-6/7 md:w-7/8 lg:w-7/10">
     <!-- 装饰 -->
     <div class="z-1 relative flex-center md:mr-[3rem]">
        <CardDecoration 
           bgColor="#615DA4"
           class="w-96" />
        <img src="@/assets/images/cards/gun.png" class="absolute left-1/2 top-1/2 -translate-y-1/2 -translate-x-1/2 drop-shadow-md" />
     </div>
    
     <!-- 信息内容 -->
     <div class="z-2 h-full space-y-6">
        <p class="you-she-biao-ti-yuan text-[8rem] md:text-[10rem] font-block">普通模式</p>
        <p class="2xl:text-2xl ">最经典、最直接的点名方式。在所有学生名单中进行完全随机抽取，被选中的名字会以醒目的方式展示在屏幕中央。公平、高效，是日常课堂提问的得力助手，能快速集中学生的注意力，营造紧张又期待的氛围。</p>
         <div class="space-x-3">
            <a-tag
               v-for="item in ['可上传文件', '可表单填写']" :key="2"
               color="#615DA4" 
               size="large">{{ item }}</a-tag>
         </div>
         <a-button type="primary" shape="round" size="large">进入<icon-arrow-right /></a-button>
     </div>
  </div>
</template>

<script setup lang="ts">
import { useTemplateRef } from 'vue'
import { IconArrowRight } from '@arco-design/web-vue/es/icon';
import CardDecoration from './Decoration.vue'
import CardTag from './Tag.vue'

//const props = defineProps<{
//  img: string,
//  title: string,
//  color: string,
//  desc?: string,
//  mode?: string[],
//  tags: string[]
//}>()
</script>

<style scoped>
</style>
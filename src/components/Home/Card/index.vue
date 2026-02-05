<template>
   <div 
      class="box-border flex flex-col flex-center w-screen px-[10vw] md:px-[18vw]" 
      :class="[$attrs.class, {
      'sm:flex-row': status === CARD_STATUS.STABLE,
      'scale-120 grayscale contrast-100': status !== CARD_STATUS.STABLE
   }]">
      <!-- 装饰 -->
      <div class="z-1 relative flex flex-center md:mr-[3rem]">
         <CardDecoration :bgColor="color" class="w-96" />
         <img :src="importImg(status === CARD_STATUS.COMING_SOON ? 'coming-soon' : img)"
            class="absolute left-1/2 top-1/2 -translate-y-1/2 -translate-x-1/2 w-100 drop-shadow-md" />
      </div>

      <!-- 信息内容 -->
      <div class="info-content z-2 h-full space-y-6">
         <p class="you-she-biao-ti-yuan text-[8rem] md:text-[10rem] text-shadow-xs"
            :class="{ 
               'text-center': status !== CARD_STATUS.STABLE
            }"
            :style="{ color }">
            {{ status ===
               CARD_STATUS.DEVELOPING ? '开发中' : (status === CARD_STATUS.COMING_SOON ? '敬请期待' : title) }}</p>
         <template v-if="status === CARD_STATUS.STABLE">
            <p class="2xl:text-2xl">{{ desc }}</p>
            <div class="flex flex-col space-x-3">
               <template v-if="modeType === MODE_TYPE.FILE_AND_FORM">
                  <a-space class="mb-6">
                     所需数据： <a-tag v-for="item in needData" :key="item.field[0]" :color="`${color}`">{{ item.field }} {{ !item.required ? '（可选）' : '' }}</a-tag>
                  </a-space>

                  <a-button-group size="large">
                     <button
                        @click="importFIle"
                        class="card-btn primary-btn border-r border-solid border-gray-200">
                        上传 <span class="font-bold">XLSX</span> 文件&nbsp;<icon-arrow-right />
                     </button>

                     <button
                        @click="showModal = !showModal"
                        class="card-btn primary-btn">
                        表单填写&nbsp;<icon-arrow-right />
                     </button>
                  </a-button-group>
               </template>

               <template v-else-if="modeType === MODE_TYPE.NO_DATA">
                  <a-tag :color size="large" class="text-lg">无需数据</a-tag>

                  <button 
                     shape="round" 
                     size="large"
                     class="card-btn primary-btn"
                     >进入<icon-arrow-right /></button>
               </template>
            </div>
         </template>
      </div>
   </div>

   <Modal
      v-model:show-modal="showModal" />
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { useFileDialog } from '@vueuse/core'
import { Message } from '@arco-design/web-vue';
import { IconArrowRight } from '@arco-design/web-vue/es/icon';

import { useLocalStorage } from '@/composables/useLocalStorage';
import CardDecoration from './Decoration.vue';
import Modal from '@/components/Modal.vue';
import importImg from '@/utils/importImg';
import { CARD, MODE_TYPE, CARD_STATUS } from '@/constant/card';

const props = defineProps<{
   index: number;
   status: CardStatus[keyof CardStatus];
   img: string;
   title: string;
   desc: string;
   color: string;
   needData: Array<{
     field: string[];
     required: boolean;
     probability?: boolean;
     default?: string[];
   }>;
   modeType: CardStatus[keyof CardStatus];
}>()

let showModal = ref(false);

// const { hasSavedData, loadData } = useLocalStorage();

// --- 文件上传 ---
const { open: openFileDialog, onChange: onFileDialogChange } = useFileDialog({
  accept: '.xlsx;.xls',
  multiple: false
})

function importFIle() {
   openFileDialog()
}

// 上传文件发生变化
onFileDialogChange(async (fileList) => {
  if (fileList && fileList.length > 0) {
   console.log(1)
   showModal.value = true;
  } else {
   showModal.value = false;
   Message.error('未选择任何文件');
  }
})
</script>

<style>
.card-btn {
   --card-color: v-bind('color');

   background-color: var(--card-color);
}

.card-btn:hover {
   background-color: color-mix(in srgb, var(--card-color), white 15%);
}

.card-btn:active {
   background-color: color-mix(in srgb, var(--card-color), black 15%);
}
</style>
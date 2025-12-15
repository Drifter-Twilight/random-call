<template>
  <a-row class="h-full w-full">
    <a-col :span="24" class="h-full">
       <TresCanvas window-size alpha :clearAlpha="0" class="z-0">
         <ModeBackground  />
       </TresCanvas>

      <div 
        ref="fileReadRef"
        @click="clickImportFile"
        class="flex flex-center relative w-full h-full "
        :class="{ 'bg-main-500/20': isOverDropZone }">
        <icon-plus 
          v-if="!isLoading" 
          class="text-[4rem] font-semibold"
          style="color: white" />

          <icon-sync 
             v-else 
             spin 
             class="text-[4rem] font-semibold"
             style="color: white" />
      </div>   
    
      <FileModal
        v-model:visible="showFileModal"
        v-model:selected-sheet-index="selectedSheetIndex"
        :sheets="sheets"
        :students="students"
        @student-probability-change="toggleStudentProbability"
        @reselect="handleReselect"
        @ok="handleOk"
        @cancel="handleModalCancel" />

      <p 
        class="absolute left-1/2 bottom-1/10 -translate-x-1/2 border-box p-4 rounded-full font-bold whitespace-nowrap bg-main-500 outline-2 outline-main-500 outline-offset-2 2xl:scale-150">
        点击/拖拽 
        <span class="text-white">.xlsx</span> 
        / 
        <span class="text-white">.xls</span> 
        文件导入
      </p>
    </a-col>
  </a-row>
</template>

<script setup lang="ts">
import { ref, watch, onMounted, useTemplateRef, h, RenderFunction, computed } from 'vue';
import { useRouter } from 'vue-router';
import { useFileDialog, useDropZone } from '@vueuse/core';
import { Message, Notification, Button } from '@arco-design/web-vue';
import { IconPlus, IconSync } from '@arco-design/web-vue/es/icon';
import { TresCanvas } from '@tresjs/core'
import FileModal from '@/components/File/Modal.vue';
import ModeBackground from '@/components/Mode/Background.vue';

// 组合式函数
import { useClassRollStorage } from '@/composables/useClassRollStorage';
import { useExcelParser } from '@/composables/useExcelParser';
import { useStudentManager } from '@/composables/useStudentManager';

const { workbook, sheets, parseFile, getSheetStudents, reset: resetParser } = useExcelParser();
const { students, initializeStudents, toggleStudentProbability, reset: resetStudents } = useStudentManager();
const { storedData, saveData, clearData, hasPreviousData } = useClassRollStorage();

const isLoading = ref(false)

// ---------------------- 点击导入逻辑 ----------------------

const { open: openFileDialog, onChange: onFileDialogChange } = useFileDialog({
  accept: '.xlsx;.xls',
  multiple: false
})

function clickImportFile() {
  openFileDialog()
}

function FileDialogChange(files: FileList | null)  {
  if (files && files.length > 0) {
    handleFileProcessing(files[0]);
  }
}

// ---------------------- 拖拽逻辑 ----------------------

const fileRead = useTemplateRef<HTMLElement>('fileReadRef')
function onDrop(files: File[] | null) {
  if (files && files.length > 0) {
    handleFileProcessing(files[0]);
  }
}

const { isOverDropZone } = useDropZone(fileRead , {
  onDrop,
  dataTypes: ['application/vnd.openxmlformats-officedocument.spreadsheetml.sheet', 'application/vnd.ms-excel'],
  multiple: false,
})

// ---------------------- 统一文件处理逻辑 ----------------------------

const showFileModal = ref(false);
const selectedSheetIndex = ref(0);
const fileName = ref('');
async function handleFileProcessing(file: File) {
  fileName.value = file.name;
  isLoading.value = true; 

  try {
    await parseFile(file);
    await updateStudentsFromSheet(selectedSheetIndex.value);
    showFileModal.value = true;
  } catch (error) {
    Message.error('文件处理失败');
  } finally { 
    isLoading.value = false; 
  }
};

// 从工作表更新学生列表
async function updateStudentsFromSheet(sheetIndex: number) {
  try {
    const studentNames = getSheetStudents(sheetIndex);
    
    if (studentNames.length === 0) {
      Message.error('所选工作表中没有找到学生姓名。');
    } else {
      initializeStudents(studentNames);
    }
  } catch (error) {
    throw error;
  }
};

// 监听工作表变化
watch(selectedSheetIndex, (newIndex) => {
  if (sheets.value.length > 0) {
    updateStudentsFromSheet(newIndex);
  }
});

// 模态框取消处理
function handleModalCancel() {
  resetParser();
  resetStudents();
};

// 重新选择文件
function handleReselect() {
  resetParser();
  resetStudents();
};

// 确认名单
function handleOk() {
  if (!workbook.value) return;
  
  const sheetName = workbook.value.SheetNames[selectedSheetIndex.value];

  saveData({
    fileName: fileName.value, // 实际项目中应该从file对象获取
    sheetName,
    students: students.value,
    timestamp: new Date().toISOString()
  });
  
  Message.success('名单已保存！');
};

// ---------------------- 本地存储处理逻辑 ----------------------------

const lastData = JSON.parse(storedData.value);
onMounted(() => {
  if(lastData) {
    const id = `${Date.now()}`;
    Notification.info({
        id,
        title: '是否使用上次的班级名单',
        duration: 10000,
        content: `${lastData.fileName} - ${lastData.sheetName}`,
        footer: h(Button, { type: 'primary', size: "small", onClick: () => router.push('/mode') }, () => '确定') as unknown as RenderFunction
      })
  }
})

// 使用上次名单
const router = useRouter()
function usePreviousData() {
  Message.info(`已加载上次名单: ${lastData.fileName} - ${lastData.sheetName}`);
  router.push('/mode')
};
</script>

<style scoped>
</style>
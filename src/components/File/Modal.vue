<template>
  <a-modal
    v-model:visible="visible"
    title="确认名单信息"
    ok-text="确认"
    cancel-text="重新选择"
    :mask-closable="false"
    @ok="handleOk"
    @cancel="handleCancel">
    <div class="confirm-modal-content">
      <div class="sheet-selector mb-4">
        <p class="mb-2">选择工作表：</p>
        <a-select 
          v-model="selectedSheetIndex" 
          placeholder="请选择工作表"
          @change="handleSheetChange">
          <a-option 
            v-for="sheet in sheets" 
            :key="sheet.index" 
            :value="sheet.index"
          >
            {{ sheet.name }}
          </a-option>
        </a-select>
      </div>

      <div class="students-section">
        <div class="flex items-center mb-2">
          <p>学生名单</p>
            <a-popover>
              <icon-question-circle-fill class="text-lg" style="color: var(--primary-color)" />

              <template #content>
                <p 
	    class="p-3 bg-[var(--color-bg-popup)] rounded shadow-lg">点击学生姓名可增加其被抽中的概率（每点击一次增加25%，最多增加100%）</p>
              </template>
            </a-popover>
        </div>

        <StudentGrid 
          :students="students" 
          @student-click="handleStudentClick" />
      </div>
    </div>
  </a-modal>
</template>

<script setup lang="ts">
import { IconQuestionCircleFill } from '@arco-design/web-vue/es/icon';
import StudentGrid from '@/components/File/StudentGrid.vue'
import type { WorkbookSheet, Student } from '@/types';

interface Props {
  sheets: WorkbookSheet[];
  students: Student[];
}

interface Emits {
  (e: 'studentProbabilityChange', studentName: string): void;
  (e: 'reselect'): void;
  (e: 'confirm'): void;
  (e: 'cancel'): void;
}

const props = defineProps<Props>();
const emit = defineEmits<Emits>();

const visible = defineModel('visible', { type: Boolean, required: true });
const selectedSheetIndex = defineModel('selectedSheetIndex', { type: Number, required: true });

const handleSheetChange = (index: number) => {
  selectedSheetIndex.value = index;
};

const handleStudentClick = (studentName: string) => {
  emit('studentProbabilityChange', studentName);
};

const handleReselect = () => {
  emit('reselect');
  visible.value = false;
};

const handleOk = () => {
  emit('confirm');
  visible.value = false;
};

const handleCancel = () => {
  emit('cancel');
  visible.value = false;
};
</script>

<style scoped>

</style>
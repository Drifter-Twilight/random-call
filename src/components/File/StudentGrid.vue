<template>
  <div class="students-grid">
    <div
      v-for="student in students"
      :key="student.name"
      class="student-item font-semibold"
      :class="`probability-${student.probability}`"
      @click="handleStudentClick(student.name)"
    >
      {{ student.name }}
    </div>
  </div>
</template>

<script setup lang="ts">
import type { Student } from '@/types';

interface Props {
  students: Student[];
}

interface Emits {
  (e: 'studentClick', studentName: string): void;
}

defineProps<Props>();
const emit = defineEmits<Emits>();

const handleStudentClick = (studentName: string) => {
  emit('studentClick', studentName);
};
</script>

<style scoped>
.students-grid {
  --sb-thumb-color: var(--primary-color);
  --sb-size: 5px;  

  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(120px, 1fr));
  gap: 10px;
  margin-bottom: 25px;
  max-height: 300px;
  overflow-y: auto;
  padding: 10px;
  border: 1px solid #eee;
  border-radius: 10px;
}

.students-grid::-webkit-scrollbar {
  width: var(--sb-size)
}

.students-grid::-webkit-scrollbar-track {
  border-radius: 18px;
}

.students-grid::-webkit-scrollbar-thumb {
  background: var(--sb-thumb-color);
  border-radius: 18px;
  
}

@supports not selector(::-webkit-scrollbar) {
  .students-grid {
    scrollbar-color: var(--sb-thumb-color);
  }
}

.student-item {
  padding: 12px 8px;
  background-color: #f8f9fa;
  border-radius: 8px;
  cursor: pointer;
  transition: all 0.2s;
  text-align: center;
  border: 2px solid transparent;
}

.student-item:hover {
  background-color: var(--primary-color-1);
  transform: translateY(-2px);
}

/* 概率等级颜色 */
.student-item.probability-1 { background-color: var(--primary-color-1); }
.student-item.probability-2 { background-color: var(--primary-color-2); }
.student-item.probability-3 { background-color: var(--primary-color-3); }
.student-item.probability-4 { background-color: var(--primary-color-4); }
</style>
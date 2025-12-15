import { reactive, computed } from 'vue';
import type { Student } from '@/types';

export function useStudentManager() {
  const students = reactive<Record<string, Student>>({});
  
  const studentList = computed(() => Object.values(students));
  
  const initializeStudents = (names: string[]) => {
    // 清空现有数据
    Object.keys(students).forEach(key => {
      delete students[key];
    });
    
    // 初始化新数据
    names.forEach(name => {
      students[name] = { name, probability: 0 };
    });
  };
  
  const toggleStudentProbability = (studentName: string) => {
    if (students[studentName]) {
      students[studentName].probability = (students[studentName].probability + 1) % 5;
    }
  };
  
  const getStudentProbability = (studentName: string): number => {
    return students[studentName]?.probability || 0;
  };
  
  const reset = () => {
    Object.keys(students).forEach(key => {
      delete students[key];
    });
  };
  
  return {
    students: studentList,
    initializeStudents,
    toggleStudentProbability,
    getStudentProbability,
    reset
  };
}
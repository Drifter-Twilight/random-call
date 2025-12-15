import { useStorage } from '@vueuse/core';
import type { ClassRollData } from '@/types';

export function useClassRollStorage() {
  const storageKey = 'class-roll-data';
  const storedData = useStorage<string | null>(storageKey, null);
  
  const saveData = (data: ClassRollData) => {
    storedData.value = JSON.stringify(data)
  };
  
  const clearData = () => {
    storedData.value = null;
  };
  
  const hasPreviousData = () => !!storedData.value;
  
  return {
    storedData: storedData as Readonly<typeof storedData>,
    saveData,
    clearData,
    hasPreviousData
  };
}
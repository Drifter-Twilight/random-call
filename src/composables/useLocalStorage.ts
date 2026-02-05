import { useStorage } from '@vueuse/core';

export function useLocalStorage() {
  const saveData = (mode: string, data: Omit<SavedData, 'mode'>) => {
    const savedData: SavedData = {
      mode,
      ...data
    };
    
    useStorage(`rollcall_${mode}_data`, savedData);
  };
  
  const loadData = (mode: string): SavedData | null => {
    const savedData = useStorage<SavedData>(`rollcall_${mode}_data`, null);
    return savedData.value;
  };
  
  const hasSavedData = (mode: string): boolean => {
    return !!loadData(mode);
  };
  
  const clearData = (mode: string) => {
    localStorage.removeItem(`rollcall_${mode}_data`);
  };
  
  return {
    saveData,
    loadData,
    hasSavedData,
    clearData
  };
}
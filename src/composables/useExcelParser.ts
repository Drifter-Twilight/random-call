import { ref } from 'vue';
import * as XLSX from 'xlsx';
import { ExcelParser } from '@/utils/excelUtils';
import type { WorkbookSheet } from '@/types';

export function useExcelParser() {
  const workbook = ref<XLSX.WorkBook | null>(null);
  const sheets = ref<WorkbookSheet[]>([]);
  
  const parseFile = async (file: File): Promise<void> => {
    workbook.value = await ExcelParser.parseFile(file);
    updateSheets();
  };
  
  const updateSheets = () => {
    if (!workbook.value) return;
    
    sheets.value = workbook.value.SheetNames.map((name, index) => ({
      name,
      index,
      data: ExcelParser.getSheetData(workbook.value!, index)
    }));
  };
  
  const getSheetStudents = (sheetIndex: number): string[] => {
    if (!workbook.value || !sheets.value[sheetIndex]) return [];
    
    const data = sheets.value[sheetIndex].data;
    const nameColumnIndex = ExcelParser.findNameColumn(data);
    
    return ExcelParser.extractStudents(data, nameColumnIndex);
  };
  
  const reset = () => {
    workbook.value = null;
    sheets.value = [];
  };
  
  return {
    workbook,
    sheets,
    parseFile,
    getSheetStudents,
    reset
  };
}
import { ref, computed } from 'vue';
import * as XLSX from 'xlsx';
import { 
  parseExcelFile, 
  autoDetectDataRange, 
  generateTableColumns, 
  generateTableData,
  getMergedCells 
} from '@/utils/excel';

export function useExcelParser() {
  // 状态
  const isLoading = ref(false);
  const error = ref<string | null>(null);
  const workbook = ref<XLSX.WorkBook | null>(null);
  const sheetData = ref<SheetData>({});
  const sheetNames = ref<string[]>([]);
  const currentSheet = ref<string>('');
  const mergedCells = ref<any[]>([]);
  
  // 配置
  const config = ref<ExcelConfig>({
    headerStartRow: 1,
    headerRows: 1,
    dataStartRow: 2,
    dataRows: 100,
    keepMergedCells: true,
    autoDetectRange: true,
    selectedSheet: ''
  });
  
  // 表格数据
  const tableColumns = ref<TableColumn[]>([]);
  const tableData = ref<Record<string, any>[]>([]);
  
  /**
   * 解析Excel文件
   */
  const parseFile = async (file: File) => {
    isLoading.value = true;
    error.value = null;
    
    try {
      const result = await parseExcelFile(file);
      
      workbook.value = result.workbook;
      sheetData.value = result.sheetData;
      sheetNames.value = result.sheetNames;
      currentSheet.value = result.sheetNames[0];
      config.value.selectedSheet = result.sheetNames[0];
      
      // 加载第一个工作表
      await loadSheetData(currentSheet.value);
      
    } catch (err: any) {
      error.value = err.message || '解析Excel文件失败';
      console.error('解析Excel文件失败:', err);
    } finally {
      isLoading.value = false;
    }
  };
  
  /**
   * 加载工作表数据
   */
  const loadSheetData = async (sheetName: string) => {
    if (!workbook.value || !sheetData.value[sheetName]) {
      return;
    }
    
    currentSheet.value = sheetName;
    config.value.selectedSheet = sheetName;
    
    const data = sheetData.value[sheetName];
    const worksheet = workbook.value.Sheets[sheetName];
    
    // 获取合并单元格信息
    if (config.value.keepMergedCells) {
      mergedCells.value = getMergedCells(worksheet);
    } else {
      mergedCells.value = [];
    }
    
    // 自动检测数据范围
    if (config.value.autoDetectRange && data.length > 0) {
      const range = autoDetectDataRange(data);
      config.value.dataRows = range.endRow - config.value.dataStartRow + 2;
    }
    
    // 生成表格列和数据
    generateTable();
  };
  
  /**
   * 生成表格
   */
  const generateTable = () => {
    if (!currentSheet.value || !sheetData.value[currentSheet.value]) {
      return;
    }
    
    const data = sheetData.value[currentSheet.value];
    
    // 生成列配置
    tableColumns.value = generateTableColumns(data, {
      headerStartRow: config.value.headerStartRow,
      headerRows: config.value.headerRows,
      dataStartRow: config.value.dataStartRow
    }, mergedCells.value);
    
    // 生成表格数据
    tableData.value = generateTableData(data, {
      dataStartRow: config.value.dataStartRow,
      dataRows: config.value.dataRows
    });
  };
  
  /**
   * 更新配置
   */
  const updateConfig = (newConfig: Partial<ExcelConfig>) => {
    config.value = { ...config.value, ...newConfig };
    generateTable();
  };
  
  /**
   * 重置配置
   */
  const resetConfig = () => {
    config.value = {
      headerStartRow: 1,
      headerRows: 1,
      dataStartRow: 2,
      dataRows: 100,
      keepMergedCells: true,
      autoDetectRange: true,
      selectedSheet: currentSheet.value
    };
    generateTable();
  };
  
  /**
   * 保存配置
   */
  const saveConfig = () => {
    const configJson = JSON.stringify(config.value);
    localStorage.setItem('excelParserConfig', configJson);
  };
  
  /**
   * 加载保存的配置
   */
  const loadSavedConfig = () => {
    const savedConfig = localStorage.getItem('excelParserConfig');
    if (savedConfig) {
      try {
        const parsedConfig = JSON.parse(savedConfig);
        config.value = { ...config.value, ...parsedConfig };
      } catch (err) {
        console.error('加载配置失败:', err);
      }
    }
  };
  
  // 计算属性
  const currentSheetData = computed(() => {
    return sheetData.value[currentSheet.value] || [];
  });
  
  const rowCount = computed(() => {
    return tableData.value.length;
  });
  
  const columnCount = computed(() => {
    return tableColumns.value.length;
  });
  
  return {
    // 状态
    isLoading,
    error,
    workbook,
    sheetData,
    sheetNames,
    currentSheet,
    mergedCells,
    config,
    tableColumns,
    tableData,
    
    // 计算属性
    currentSheetData,
    rowCount,
    columnCount,
    
    // 方法
    parseFile,
    loadSheetData,
    generateTable,
    updateConfig,
    resetConfig,
    saveConfig,
    loadSavedConfig
  };
}
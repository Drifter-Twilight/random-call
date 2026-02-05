<template>
  <a-modal v-model:visible="showModal" title="数据预览" :mask-closable="false"
    body-class="max-h-[70vh] max-w-[90vw] overflow-auto" @cancel="handleCancel">
    
  </a-modal>
</template>

<script setup lang="ts">
import { ref, computed, watch } from 'vue';
import {
  IconUpload, IconCheckCircleFill, IconCheckCircle,
  IconExclamationCircleFill, IconMinusCircle, IconInfoCircle
} from '@arco-design/web-vue/es/icon';
import { ExcelParser, type ExcelSheet, type TableConfig } from '@/utils/excel';

const showModal = defineModel('showModal', {
  type: Boolean,
  required: true,
  default: false,
});

const tableConfig = ref<TableConfig>({ columns: [], data: [], mergedCells: [] });

// interface Props {
//   visible: boolean;
//   fieldConfigs: any[];
//   title?: string;
// }

// interface Emits {
//   (e: 'update:visible', value: boolean): void;
//   (e: 'confirm', data: any): void;
//   (e: 'cancel'): void;
// }

// const props = withDefaults(defineProps<Props>(), {
//   title: '上传数据文件'
// });

// const emit = defineEmits<Emits>();

// const excelParser = new ExcelParser();
const excelData = ref<{
  sheets: ExcelSheet[];
  currentSheet?: ExcelSheet;
} | null>(null);
// const activeSheet = ref<string>('');
// const tableConfig = ref<TableConfig>({ columns: [], data: [], mergedCells: [] });
const fieldMatches = ref<any[]>([]);
// const loading = ref(false);

// const modalTitle = computed(() => {
//   return excelData.value ? `${props.title} - ${activeSheet.value}` : props.title;
// });

// const isDataValid = computed(() => {
//   return fieldMatches.value.every(field => field.isMatched);
// });

// const confirmText = computed(() => {
//   return isDataValid.value ? '确认使用此数据' : '数据不完整';
// });

// // 处理上传
// const handleUpload = async (options: any) => {
//   const { file } = options;
//   loading.value = true;

//   try {
//     const sheets = await excelParser.parseFile(file);
//     excelData.value = {
//       sheets,
//       currentSheet: sheets[0]
//     };
//     activeSheet.value = sheets[0].name;
//   } catch (error) {
//     console.error('解析 Excel 文件失败:', error);
//     // 这里可以添加错误提示
//   } finally {
//     loading.value = false;
//   }
// };

// // 切换工作表
// watch(activeSheet, (sheetName) => {
//   if (excelData.value) {
//     const sheet = excelData.value.sheets.find(s => s.name === sheetName);
//     if (sheet) {
//       excelData.value.currentSheet = sheet;
//       tableConfig.value = excelParser.convertToTableConfig(sheet);

//       // 检测字段匹配
//       if (props.fieldConfigs.length > 0) {
//         fieldMatches.value = excelParser.detectFields(
//           tableConfig.value.columns,
//           props.fieldConfigs
//         );
//       }
//     }
//   }
// });

// // 合并单元格处理
// const handleSpanMethod = ({ row, column }: any) => {
//   const rowIndex = tableConfig.value.data.indexOf(row);
//   const colIndex = tableConfig.value.columns.findIndex((col: any) => col.key === column.key);

//   const merge = tableConfig.value.mergedCells.find(
//     m => m.rowIndex === rowIndex && m.colIndex === colIndex
//   );

//   if (merge) {
//     return {
//       rowspan: merge.rowSpan,
//       colspan: merge.colSpan
//     };
//   }

//   return {
//     rowspan: 1,
//     colspan: 1
//   };
// };

// // 判断列是否匹配
// const isColumnMatched = (column: any): boolean => {
//   if (!column.dataIndex) return false;

//   return fieldMatches.value.some(field =>
//     field.matchedColumns.some((col: any) => col.dataIndex === column.dataIndex)
//   );
// };

// // 获取行样式
// const getRowClass = (record: any, rowIndex: number) => {
//   // 可以根据需要添加行样式
//   return '';
// };

// // 确认
// const handleOk = () => {
//   if (!excelData.value || !isDataValid.value) return;

//   emit('confirm', {
//     sheets: excelData.value.sheets,
//     currentSheet: excelData.value.currentSheet,
//     tableConfig: tableConfig.value,
//     fieldMatches: fieldMatches.value
//   });
 
//   handleCancel();
// };
3
// 取消33
const handleCancel = () => {
  excelData.value = null;
  tableConfig.value = { columns: [], data: [], mergedCells: [] };
  fieldMatches.value = [];
  showModal.value = false;
};
</script>

<style scoped>
.upload-area {
  padding: 60px 0;
  text-align: center;
}

.upload-content {
  display: inline-flex;
  flex-direction: column;
  align-items: center;
  cursor: pointer;
}

.upload-icon {
  font-size: 48px;
  color: var(--color-text-4);
  margin-bottom: 16px;
}

.upload-text {
  color: var(--color-text-2);
  font-size: 14px;
}

.upload-hint {
  color: var(--color-text-4);
  font-size: 12px;
  margin-top: 4px;
}

.excel-preview {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.sheet-tabs {
  flex: 1;
}

.field-status {
  background: var(--color-fill-2);
  border-radius: 4px;
  padding: 12px;
  margin-bottom: 16px;
}

.status-title {
  font-weight: 500;
  margin-bottom: 8px;
  color: var(--color-text-1);
}

.status-items {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
}

.status-item {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 8px 12px;
  background: white;
  border-radius: 4px;
  border: 1px solid var(--color-border-2);
  min-width: 200px;
}

.status-item.success {
  border-color: var(--color-green-light-2);
  background: var(--color-green-light-1);
}

.status-item.warning {
  border-color: var(--color-orange-light-2);
  background: var(--color-orange-light-1);
}

.status-item.info {
  border-color: var(--color-gray-light-2);
  background: var(--color-gray-light-1);
}

.field-name {
  font-weight: 500;
  color: var(--color-text-1);
}

.required-tag {
  font-size: 12px;
  padding: 1px 6px;
  background: var(--color-red-light-1);
  color: var(--color-red);
  border-radius: 2px;
  margin-left: 4px;
}

.matched-columns {
  margin-left: auto;
  display: flex;
  align-items: center;
  gap: 4px;
  font-size: 12px;
  color: var(--color-text-3);
}

.table-container {
  border: 1px solid var(--color-border-2);
  border-radius: 4px;
  overflow: hidden;
}

.header-cell {
  display: flex;
  align-items: center;
  justify-content: center;
}

.header-cell.matched-header {
  background: var(--color-green-light-1);
  font-weight: 500;
}

.preview-info {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 8px 12px;
  background: var(--color-fill-2);
  border-radius: 4px;
  font-size: 12px;
  color: var(--color-text-2);
}

.preview-info .info-item {
  display: flex;
  align-items: center;
  gap: 4px;
}

.error-message {
  display: flex;
  align-items: center;
  gap: 4px;
  color: var(--color-red);
  font-weight: 500;
}
</style>
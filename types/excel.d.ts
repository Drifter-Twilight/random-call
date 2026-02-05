// 工作表数据
interface SheetData {
  [key: string]: any[][];
}

// Excel配置
interface ExcelConfig {
  headerStartRow: number;
  headerRows: number;
  dataStartRow: number;
  dataRows: number;
  keepMergedCells: boolean;
  autoDetectRange: boolean;
  selectedSheet: string;
}

// 单元格坐标
interface CellPosition {
  row: number;
  col: number;
}

// 单元格选择范围
interface CellRange {
  startRow: number;
  startCol: number;
  endRow: number;
  endCol: number;
}

// 表格列定义
interface TableColumn {
  title: string | ((data: Record<string, any>) => any);
  dataIndex: string;
  key: string;
  width?: number;
  children?: TableColumn[];
  [key: string]: any;
}

// 合并单元格信息
interface MergedCellInfo {
  s: { r: number; c: number }; // 起始位置
  e: { r: number; c: number }; // 结束位置
}
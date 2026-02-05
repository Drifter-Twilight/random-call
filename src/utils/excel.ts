import * as XLSX from 'xlsx';

/**
 * 数字转Excel列字母
 */
export function numberToColumnLetter(num: number): string {
  let letter = '';
  while (num >= 0) {
    letter = String.fromCharCode((num % 26) + 65) + letter;
    num = Math.floor(num / 26) - 1;
  }
  return letter;
}

/**
 * Excel列字母转数字
 */
export function columnLetterToNumber(letter: string): number {
  let result = 0;
  for (let i = 0; i < letter.length; i++) {
    result = result * 26 + (letter.charCodeAt(i) - 64);
  }
  return result - 1;
}

/**
 * 解析Excel文件
 */
export async function parseExcelFile(file: File): Promise<{
  workbook: XLSX.WorkBook;
  sheetData: SheetData;
  sheetNames: string[];
}> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    
    reader.onload = (e) => {
      try {
        const data = new Uint8Array(e.target?.result as ArrayBuffer);
        const workbook = XLSX.read(data, { type: 'array' });
        
        // 提取所有工作表数据
        const sheetData: SheetData = {};
        const sheetNames = workbook.SheetNames;
        
        sheetNames.forEach(sheetName => {
          const worksheet = workbook.Sheets[sheetName];
          // 转换为二维数组
          const jsonData = XLSX.utils.sheet_to_json(worksheet, {
            header: 1,
            defval: '',
            raw: false
          });
          sheetData[sheetName] = jsonData as any[][];
        });
        
        resolve({ workbook, sheetData, sheetNames });
      } catch (error) {
        reject(new Error(`解析Excel文件失败: ${error.message}`));
      }
    };
    
    reader.onerror = () => {
      reject(new Error('读取文件失败'));
    };
    
    reader.readAsArrayBuffer(file);
  });
}

/**
 * 自动检测数据范围
 */
export function autoDetectDataRange(data: any[][]): {
  startRow: number;
  endRow: number;
  startCol: number;
  endCol: number;
} {
  if (!data || data.length === 0) {
    return { startRow: 0, endRow: 0, startCol: 0, endCol: 0 };
  }
  
  let maxRow = 0;
  let maxCol = 0;
  let minRowWithData = Infinity;
  let minColWithData = Infinity;
  
  // 检测连续空行和空列来确定数据边界
  for (let row = 0; row < data.length; row++) {
    let rowHasData = false;
    for (let col = 0; col < (data[row] || []).length; col++) {
      if (data[row][col] !== undefined && data[row][col] !== '') {
        rowHasData = true;
        maxCol = Math.max(maxCol, col);
        minColWithData = Math.min(minColWithData, col);
      }
    }
    if (rowHasData) {
      maxRow = row;
      minRowWithData = Math.min(minRowWithData, row);
    }
  }
  
  return {
    startRow: minRowWithData,
    endRow: maxRow,
    startCol: minColWithData,
    endCol: maxCol
  };
}

/**
 * 获取合并单元格信息
 */
export function getMergedCells(worksheet: XLSX.WorkSheet): MergedCellInfo[] {
  if (!worksheet['!merges']) return [];
  return worksheet['!merges'] || [];
}

/**
 * 生成Arco Table列配置
 */
export function generateTableColumns(
  data: any[][],
  config: {
    headerStartRow: number;
    headerRows: number;
    dataStartRow: number;
  },
  mergedCells: MergedCellInfo[] = []
): TableColumn[] {
  const columns: TableColumn[] = [];
  const { headerStartRow, headerRows, dataStartRow } = config;
  
  // 如果没有数据，返回空数组
  if (!data || data.length === 0) {
    return columns;
  }
  
  // 确定最大列数
  let maxCols = 0;
  for (let row = 0; row < Math.min(data.length, dataStartRow + 20); row++) {
    maxCols = Math.max(maxCols, data[row]?.length || 0);
  }
  
  // 处理分组表头
  if (headerRows > 1) {
    // 多级表头处理
    const headerData = data.slice(headerStartRow - 1, headerStartRow - 1 + headerRows);
    
    // 创建表头结构
    const columnMap = new Map();
    
    for (let col = 0; col < maxCols; col++) {
      let currentParent: any = columns;
      
      for (let row = 0; row < headerRows; row++) {
        const headerValue = headerData[row]?.[col] || `Column ${col + 1}`;
        const columnKey = `col-${row}-${col}`;
        
        if (row === headerRows - 1) {
          // 最后一级，添加数据列
          currentParent.push({
            title: headerValue,
            dataIndex: `col${col}`,
            key: columnKey,
            width: 120
          });
        } else {
          // 查找或创建父级
          let existingParent = currentParent.find((col: any) => col.title === headerValue);
          
          if (!existingParent) {
            existingParent = {
              title: headerValue,
              key: columnKey,
              children: []
            };
            currentParent.push(existingParent);
          }
          
          currentParent = existingParent.children;
        }
      }
    }
  } else {
    // 单级表头
    const headerRow = data[headerStartRow - 1] || [];
    
    for (let col = 0; col < maxCols; col++) {
      const headerValue = headerRow[col] || `Column ${col + 1}`;
      
      columns.push({
        title: headerValue,
        dataIndex: `col${col}`,
        key: `col-${col}`,
        width: 120,
        // 添加单元格合并处理
        customCell: (record: any, rowIndex: number) => {
          // 检查是否需要合并单元格
          const mergedCell = mergedCells.find(m => 
            m.s.r === rowIndex + dataStartRow - 1 && m.s.c === col
          );
          
          if (mergedCell) {
            const rowSpan = mergedCell.e.r - mergedCell.s.r + 1;
            const colSpan = mergedCell.e.c - mergedCell.s.c + 1;
            
            return {
              rowSpan,
              colSpan
            };
          }
          
          return {};
        }
      });
    }
  }
  
  return columns;
}

/**
 * 生成Arco Table数据
 */
export function generateTableData(
  data: any[][],
  config: {
    dataStartRow: number;
    dataRows: number;
  }
): Record<string, any>[] {
  const { dataStartRow, dataRows } = config;
  const tableData: Record<string, any>[] = [];
  
  // 确定数据范围
  const startIndex = dataStartRow - 1;
  const endIndex = Math.min(startIndex + dataRows, data.length);
  
  // 确定最大列数
  let maxCols = 0;
  for (let row = startIndex; row < endIndex; row++) {
    maxCols = Math.max(maxCols, data[row]?.length || 0);
  }
  
  // 生成表格数据
  for (let row = startIndex; row < endIndex; row++) {
    const rowData: Record<string, any> = {
      key: `row-${row}`,
      __rowIndex: row // 保存原始行索引
    };
    
    for (let col = 0; col < maxCols; col++) {
      rowData[`col${col}`] = data[row]?.[col] || '';
      // 保存原始列索引
      rowData[`__col${col}`] = col;
    }
    
    tableData.push(rowData);
  }
  
  return tableData;
}
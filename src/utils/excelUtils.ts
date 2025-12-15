import * as XLSX from 'xlsx';

export class ExcelParser {
  /**
   * 解析Excel文件
   */
  static async parseFile(file: File): Promise<XLSX.WorkBook> {
    try {
      const arrayBuffer = await file.arrayBuffer();
      const data = new Uint8Array(arrayBuffer);
      return XLSX.read(data, { type: 'array' });
    } catch (error) {
      throw new Error(`文件解析失败: ${error instanceof Error ? error.message : '未知错误'}`);
    }
  }

  /**
   * 获取工作表数据
   */
  static getSheetData(workbook: XLSX.WorkBook, sheetIndex: number): any[][] {
    const sheetName = workbook.SheetNames[sheetIndex];
    const worksheet = workbook.Sheets[sheetName];
    return XLSX.utils.sheet_to_json(worksheet, { header: 1 });
  }

  /**
   * 查找姓名列索引
   */
  static findNameColumn(data: any[][]): number {
    if (!data || data.length === 0) return -1;
    
    const nameKeywords = ['姓名', '名字', '学生', '学生姓名', '名称', 'name', 'student'];
    const headerRow = data[0];
    
    // 检查表头行
    for (let i = 0; i < headerRow.length; i++) {
      const cellValue = headerRow[i] ? headerRow[i].toString().toLowerCase() : '';
      if (nameKeywords.some(keyword => cellValue.includes(keyword))) {
        return i;
      }
    }
    
    // 如果表头没有匹配，尝试查找包含中文姓名的列
    for (let i = 0; i < data[0].length; i++) {
      for (let j = 1; j < Math.min(5, data.length); j++) {
        if (data[j] && data[j][i]) {
          const cellValue = data[j][i].toString();
          // 简单的中文姓名检测（2-4个中文字符）
          if (/^[\u4e00-\u9fa5]{2,4}$/.test(cellValue.trim())) {
            return i;
          }
        }
      }
    }
    
    return -1;
  }

  /**
   * 从数据中提取学生姓名
   */
  static extractStudents(data: any[][], nameColumnIndex: number): string[] {
    const students: string[] = [];
    
    for (let i = 1; i < data.length; i++) {
      if (data[i] && data[i][nameColumnIndex]) {
        const name = data[i][nameColumnIndex].toString().trim();
        if (name) {
          students.push(name);
        }
      }
    }
    
    return students;
  }
}
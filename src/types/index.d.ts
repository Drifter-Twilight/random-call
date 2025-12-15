export interface Student {
  name: string;
  probability: number; // 0-4，对应0%-100%
}

export interface ClassRollData {
  fileName: string;
  sheetName: string;
  students: Student[];
  timestamp: string;
}

export interface WorkbookSheet {
  name: string;
  index: number;
  data: any[][];
}
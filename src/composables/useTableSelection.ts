import { ref, reactive, onMounted, onUnmounted } from 'vue';

export function useTableSelection() {
  // 选择状态
  const isCtrlPressed = ref(false);
  const isMouseDown = ref(false);
  const selectionStart = ref<CellPosition | null>(null);
  const selectedCells = reactive(new Set<string>());
  const selectedRange = ref<CellRange | null>(null);
  
  /**
   * 添加键盘事件监听
   */
  const setupKeyboardListeners = () => {
    const handleKeyDown = (e: KeyboardEvent) => {
      isCtrlPressed.value = e.ctrlKey || e.metaKey;
    };
    
    const handleKeyUp = (e: KeyboardEvent) => {
      isCtrlPressed.value = e.ctrlKey || e.metaKey;
    };
    
    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('keyup', handleKeyUp);
    
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('keyup', handleKeyUp);
    };
  };
  
  /**
   * 开始选择
   */
  const startSelection = (row: number, col: number) => {
    if (!isCtrlPressed.value) {
      clearSelection();
    }
    
    selectionStart.value = { row, col };
    isMouseDown.value = true;
    selectCell(row, col, isCtrlPressed.value);
  };
  
  /**
   * 更新选择
   */
  const updateSelection = (row: number, col: number) => {
    if (!isMouseDown.value || !selectionStart.value) return;
    
    const startRow = selectionStart.value.row;
    const startCol = selectionStart.value.col;
    
    selectRange(
      startRow,
      startCol,
      row,
      col,
      isCtrlPressed.value
    );
  };
  
  /**
   * 结束选择
   */
  const endSelection = () => {
    isMouseDown.value = false;
    selectionStart.value = null;
  };
  
  /**
   * 选择单个单元格
   */
  const selectCell = (row: number, col: number, addToSelection = false) => {
    const cellId = `${row},${col}`;
    
    if (!addToSelection && !isCtrlPressed.value) {
      selectedCells.clear();
    }
    
    if (selectedCells.has(cellId)) {
      selectedCells.delete(cellId);
    } else {
      selectedCells.add(cellId);
    }
    
    updateSelectedRange();
  };
  
  /**
   * 选择范围
   */
  const selectRange = (
    startRow: number,
    startCol: number,
    endRow: number,
    endCol: number,
    addToSelection = false
  ) => {
    if (!addToSelection && !isCtrlPressed.value) {
      selectedCells.clear();
    }
    
    const minRow = Math.min(startRow, endRow);
    const maxRow = Math.max(startRow, endRow);
    const minCol = Math.min(startCol, endCol);
    const maxCol = Math.max(startCol, endCol);
    
    for (let row = minRow; row <= maxRow; row++) {
      for (let col = minCol; col <= maxCol; col++) {
        selectedCells.add(`${row},${col}`);
      }
    }
    
    selectedRange.value = {
      startRow: minRow,
      startCol: minCol,
      endRow: maxRow,
      endCol: maxCol
    };
  };
  
  /**
   * 选择整行
   */
  const selectRow = (row: number, addToSelection = false) => {
    if (!addToSelection && !isCtrlPressed.value) {
      selectedCells.clear();
    }
    
    // 假设列数为100，实际应该根据表格列数动态获取
    for (let col = 0; col < 100; col++) {
      selectedCells.add(`${row},${col}`);
    }
    
    updateSelectedRange();
  };
  
  /**
   * 选择整列
   */
  const selectColumn = (col: number, addToSelection = false) => {
    if (!addToSelection && !isCtrlPressed.value) {
      selectedCells.clear();
    }
    
    // 假设行数为100，实际应该根据表格行数动态获取
    for (let row = 0; row < 100; row++) {
      selectedCells.add(`${row},${col}`);
    }
    
    updateSelectedRange();
  };
  
  /**
   * 清除选择
   */
  const clearSelection = () => {
    selectedCells.clear();
    selectedRange.value = null;
  };
  
  /**
   * 更新选择范围
   */
  const updateSelectedRange = () => {
    if (selectedCells.size === 0) {
      selectedRange.value = null;
      return;
    }
    
    let minRow = Infinity;
    let maxRow = -Infinity;
    let minCol = Infinity;
    let maxCol = -Infinity;
    
    selectedCells.forEach(cellId => {
      const [row, col] = cellId.split(',').map(Number);
      minRow = Math.min(minRow, row);
      maxRow = Math.max(maxRow, row);
      minCol = Math.min(minCol, col);
      maxCol = Math.max(maxCol, col);
    });
    
    selectedRange.value = {
      startRow: minRow,
      startCol: minCol,
      endRow: maxRow,
      endCol: maxCol
    };
  };
  
  /**
   * 检查单元格是否被选中
   */
  const isCellSelected = (row: number, col: number): boolean => {
    return selectedCells.has(`${row},${col}`);
  };
  
  /**
   * 获取选择信息
   */
  const getSelectionInfo = () => {
    const count = selectedCells.size;
    
    if (count === 0) {
      return { text: '未选择任何单元格', count: 0 };
    } else if (count === 1) {
      const cellId = Array.from(selectedCells)[0];
      const [row, col] = cellId.split(',').map(Number);
      return { 
        text: `选中单元格: ${col + 1}列 ${row + 1}行`, 
        count: 1 
      };
    } else {
      return { 
        text: `选中 ${count} 个单元格`, 
        count 
      };
    }
  };
  
  // 初始化
  onMounted(() => {
    const cleanup = setupKeyboardListeners();
    onUnmounted(cleanup);
  });
  
  return {
    // 状态
    isCtrlPressed,
    isMouseDown,
    selectedCells,
    selectedRange,
    
    // 方法
    startSelection,
    updateSelection,
    endSelection,
    selectCell,
    selectRange,
    selectRow,
    selectColumn,
    clearSelection,
    isCellSelected,
    getSelectionInfo
  };
}
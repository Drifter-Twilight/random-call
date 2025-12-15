import { ref } from 'vue'

interface RemAdaptiveOptions {
  designWidth?: number;     // 设计稿宽度，默认1920
  designFontSize?: number;  // 设计稿基准字体大小，默认16
  minWidth?: number;        // 最小宽度限制，默认1024
  maxWidth?: number;        // 最大宽度限制，默认2560
  immediate?: boolean;      // 是否立即执行，默认true
}

export const useRemAdaptive = (options: RemAdaptiveOptions = {}) => {
  const {
    designWidth = 1920,
    designFontSize = 16,
    minWidth = 1024,
    maxWidth = 2560,
    immediate = true
  } = options;
  
  const screenWidth = ref(window.innerWidth);
  const fontSize = ref(designFontSize);
  
  // 计算并设置根元素字体大小
  const setRootFontSize = () => {
    screenWidth.value = window.innerWidth;
    
    // 限制屏幕宽度在最小和最大值之间
    const width = Math.max(minWidth, Math.min(screenWidth.value, maxWidth));
    
    // 根据屏幕宽度计算字体大小
    const scale = width / designWidth;
    fontSize.value = parseFloat((designFontSize * scale).toFixed(2));
    
    // 设置根元素字体大小
    document.documentElement.style.fontSize = `${fontSize.value}px`;
  };
  
  // 防抖函数
  const debounce = (func: Function, wait: number) => {
    let timeout: number;
    return function executedFunction(...args: any[]) {
      const later = () => {
        clearTimeout(timeout);
        func(...args);
      };
      clearTimeout(timeout);
      timeout = setTimeout(later, wait);
    };
  };
  
  // 防抖版本的处理函数
  const debouncedSetRootFontSize = debounce(setRootFontSize, 100);
  
  // 初始化
  const init = () => {
    if (immediate) {
      setRootFontSize();
    }
    
    // 监听窗口大小变化
    window.addEventListener('resize', debouncedSetRootFontSize);
  };
  
  // 销毁
  const destroy = () => {
    window.removeEventListener('resize', debouncedSetRootFontSize);
    // 恢复默认字体大小
    document.documentElement.style.fontSize = '';
  };
  
  // 手动更新
  const update = () => {
    setRootFontSize();
  };
  
  // 重置为默认值
  const reset = () => {
    document.documentElement.style.fontSize = `${designFontSize}px`;
    fontSize.value = designFontSize;
  };
  
  return {
    screenWidth,
    fontSize,
    init,
    destroy,
    update,
    reset
  };
};
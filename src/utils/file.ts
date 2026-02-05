/**
 * 格式化文件大小
 */
export function formatFileSize(bytes: number): string {
  if (bytes === 0) return '0 Bytes';
  
  const k = 1024;
  const sizes = ['Bytes', 'KB', 'MB', 'GB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  
  return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
}

/**
 * 验证文件类型
 */
export function validateFileType(file: File, allowedTypes: string[]): boolean {
  const fileExtension = file.name.split('.').pop()?.toLowerCase() || '';
  const mimeType = file.type;
  
  // 检查MIME类型
  if (mimeType && allowedTypes.includes(mimeType)) {
    return true;
  }
  
  // 检查文件扩展名
  const allowedExtensions = allowedTypes.map(type => {
    if (type.startsWith('.')) return type.substring(1);
    if (type.includes('/')) {
      // 从MIME类型提取扩展名
      const parts = type.split('/');
      return parts[1]?.split('.')[1] || parts[1];
    }
    return type;
  });
  
  return allowedExtensions.includes(fileExtension);
}

/**
 * 验证文件大小
 */
export function validateFileSize(file: File, maxSizeMB: number): boolean {
  const maxSize = maxSizeMB * 1024 * 1024; // 转换为字节
  return file.size <= maxSize;
}
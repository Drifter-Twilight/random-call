/**
 * 生成指定范围内的随机整数
 * @param min 最小值（包含）
 * @param max 最大值（包含）
 * @returns 范围内的随机整数
 */
export function getRandom(min: number, max: number): number {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

/**
 * 生成指定范围内的随机数，但排除某个区间
 * @param min 最小值
 * @param max 最大值
 * @param excludeMin 排除区间的最小值
 * @param excludeMax 排除区间的最大值
 * @returns 排除指定区间后的随机数
 */
export function getRandomNumberInRanges(
  min: number, 
  max: number, 
  excludeMin: number, 
  excludeMax: number
): number {
  // 验证输入有效性
  if (min >= max) {
    throw new Error("min must be less than max");
  }
  if (excludeMin >= excludeMax) {
    throw new Error("excludeMin must be less than excludeMax");
  }
  if (excludeMin <= min || excludeMax >= max) {
    throw new Error("exclude range must be within the main range");
  }

  // 计算两个有效区间的长度
  const firstRangeLength = excludeMin - min;
  const secondRangeLength = max - excludeMax;
  const totalLength = firstRangeLength + secondRangeLength;

  // 生成随机数决定落在哪个区间
  const random = Math.random() * totalLength;

  if (random < firstRangeLength) {
    // 落在第一个区间
    return min + random;
  } else {
    // 落在第二个区间
    return excludeMax + (random - firstRangeLength);
  }
}

/**
 * 生成指定范围内的随机整数，但排除某个区间
 * @param min 最小值（包含）
 * @param max 最大值（包含）
 * @param excludeMin 排除区间的最小值
 * @param excludeMax 排除区间的最大值
 * @returns 排除指定区间后的随机整数
 */
export function getRandomIntegerInRanges(
  min: number, 
  max: number, 
  excludeMin: number, 
  excludeMax: number
): number {
  const randomNum = getRandomNumberInRanges(min, max + 1, excludeMin, excludeMax);
  return Math.floor(randomNum);
}

/**
 * 通用的随机数生成器，支持多个排除区间
 */
interface Range {
  min: number;
  max: number;
}

/**
 * 生成指定范围内的随机数，支持排除多个区间
 * @param mainRange 主范围
 * @param excludeRanges 要排除的区间数组
 * @returns 排除指定区间后的随机数
 */
export function getRandomNumberWithExclusions(
  mainRange: Range,
  excludeRanges: Range[]
): number {
  const { min, max } = mainRange;
  
  // 计算所有有效区间
  const validRanges: Range[] = [];
  let currentStart = min;
  
  // 对排除区间进行排序
  const sortedExcludes = [...excludeRanges].sort((a, b) => a.min - b.min);
  
  for (const exclude of sortedExcludes) {
    if (currentStart < exclude.min) {
      validRanges.push({ min: currentStart, max: exclude.min });
    }
    currentStart = Math.max(currentStart, exclude.max);
  }
  
  // 添加最后一个区间
  if (currentStart < max) {
    validRanges.push({ min: currentStart, max });
  }
  
  // 计算总长度
  const totalLength = validRanges.reduce((sum, range) => sum + (range.max - range.min), 0);
  
  if (totalLength <= 0) {
    throw new Error("No valid ranges available after exclusions");
  }
  
  // 生成随机数
  const random = Math.random() * totalLength;
  
  // 确定落在哪个区间
  let accumulated = 0;
  for (const range of validRanges) {
    const rangeLength = range.max - range.min;
    if (random < accumulated + rangeLength) {
      return range.min + (random - accumulated);
    }
    accumulated += rangeLength;
  }
  
  return validRanges[validRanges.length - 1].max;
}

/**
 * 生成指定范围内的随机整数，支持排除多个区间
 * @param mainRange 主范围
 * @param excludeRanges 要排除的区间数组
 * @returns 排除指定区间后的随机整数
 */
export function getRandomIntegerWithExclusions(
  mainRange: Range,
  excludeRanges: Range[]
): number {
  const randomNum = getRandomNumberWithExclusions(
    { min: mainRange.min, max: mainRange.max + 1 },
    excludeRanges
  );
  return Math.floor(randomNum);
}
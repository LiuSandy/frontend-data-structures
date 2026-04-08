/**
 * 合并区间 (Merge Intervals)
 * 
 * 使用示例 (日历 / 日程可用性):
 * // 区间表示 [开始时间, 结束时间]
 * const meetings = [
 *   [1, 3],   // 下午 1:00 - 3:00
 *   [2, 6],   // 下午 2:00 - 6:00 (与上一个重叠)
 *   [8, 10],  // 晚上 8:00 - 10:00
 *   [15, 18]  // 第二天下午 3:00 - 6:00
 * ];
 * 
 * const busyTimeSlots = mergeIntervals(meetings);
 * // 结果: [[1, 6], [8, 10], [15, 18]]
 * // 重叠的会议 [1, 3] 和 [2, 6] 被合并为 [1, 6]
 */
export function mergeIntervals(intervals) {
  if (!intervals.length) return [];
  
  intervals.sort((a, b) => a[0] - b[0]);
  const merged = [intervals[0]];
  
  for (let i = 1; i < intervals.length; i++) {
    const current = intervals[i];
    const lastMerged = merged[merged.length - 1];
    
    if (current[0] <= lastMerged[1]) {
      lastMerged[1] = Math.max(lastMerged[1], current[1]);
    } else {
      merged.push(current);
    }
  }
  
  return merged;
}

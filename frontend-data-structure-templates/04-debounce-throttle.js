/**
 * 防抖 (Debounce) & 节流 (Throttle)
 * 
 * 使用示例:
 * // 防抖: 在最后一次调用后经过指定时间才执行。
 * // 适用于搜索输入、窗口大小调整。
 * const handleSearch = debounce((query) => {
 *   console.log(`搜索: ${query}`);
 * }, 500);
 * 
 * // 节流: 在指定时间段内最多执行一次。
 * // 适用于滚动事件、按钮点击。
 * const handleScroll = throttle(() => {
 *   console.log('已滚动！');
 * }, 1000);
 */
export function debounce(func, wait) {
  let timeout;
  return function executedFunction(...args) {
    const later = () => {
      clearTimeout(timeout);
      func(...args);
    };
    clearTimeout(timeout);
    timeout = setTimeout(later, wait);
  };
}

export function throttle(func, limit) {
  let inThrottle;
  return function(...args) {
    if (!inThrottle) {
      func(...args);
      inThrottle = true;
      setTimeout(() => inThrottle = false, limit);
    }
  };
}

/**
 * 事件总线 (发布/订阅模式)
 * 
 * 使用示例:
 * const bus = new EventBus();
 * 
 * // 订阅事件
 * const handleUserLogin = (user) => console.log(`用户登录: ${user.name}`);
 * bus.on('login', handleUserLogin);
 * 
 * // 仅订阅一次
 * bus.once('init', () => console.log('应用已初始化'));
 * 
 * // 发布事件
 * bus.emit('init'); // 打印: 应用已初始化
 * bus.emit('login', { name: 'Alice' }); // 打印: 用户登录: Alice
 * 
 * // 取消订阅
 * bus.off('login', handleUserLogin);
 */
class EventBus {
  constructor() {
    this.events = {};
  }

  on(event, callback) {
    console.log(`[EventBus] on: 订阅事件 "${event}"`, callback);
    if (!this.events[event]) {
      this.events[event] = [];
    }
    this.events[event].push(callback);
  }

  off(event, callback) {
    console.log(`[EventBus] off: 取消订阅事件 "${event}"`, callback);
    if (!this.events[event]) return;
    this.events[event] = this.events[event].filter(cb => cb !== callback);
  }

  emit(event, ...args) {
    console.log(`[EventBus] emit: 触发事件 "${event}" 参数:`, args);
    if (!this.events[event]) return;
    this.events[event].forEach(callback => callback(...args));
  }

  once(event, callback) {
    console.log(`[EventBus] once: 单次订阅事件 "${event}"`, callback);
    const onceCallback = (...args) => {
      callback(...args);
      this.off(event, onceCallback);
    };
    this.on(event, onceCallback);
  }
}
export default EventBus;

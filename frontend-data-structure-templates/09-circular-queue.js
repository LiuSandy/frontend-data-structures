/**
 * 循环队列 (Circular Queue)
 * 
 * 使用示例 (固定大小的日志缓冲区):
 * const logBuffer = new CircularQueue(3);
 * 
 * logBuffer.enqueue('日志 1');
 * logBuffer.enqueue('日志 2');
 * logBuffer.enqueue('日志 3');
 * 
 * console.log(logBuffer.isFull()); // true
 * // logBuffer.enqueue('日志 4'); // 返回 false (队列已满)
 * 
 * console.log(logBuffer.dequeue()); // '日志 1'
 * logBuffer.enqueue('日志 4'); // 现在成功了
 * console.log(logBuffer.dequeue()); // '日志 2'
 */
class CircularQueue {
  constructor(capacity) {
    this.capacity = capacity;
    this.queue = new Array(capacity);
    this.head = -1;
    this.tail = -1;
  }

  enqueue(item) {
    if (this.isFull()) return false;
    if (this.isEmpty()) this.head = 0;
    this.tail = (this.tail + 1) % this.capacity;
    this.queue[this.tail] = item;
    return true;
  }

  dequeue() {
    if (this.isEmpty()) return null;
    const item = this.queue[this.head];
    if (this.head === this.tail) {
      this.head = -1;
      this.tail = -1;
    } else {
      this.head = (this.head + 1) % this.capacity;
    }
    return item;
  }

  isEmpty() {
    return this.head === -1;
  }

  isFull() {
    return (this.tail + 1) % this.capacity === this.head;
  }
}
export default CircularQueue;

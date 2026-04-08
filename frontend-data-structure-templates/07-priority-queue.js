/**
 * 优先队列 (最小/最大堆)
 * 
 * 使用示例:
 * // 最大优先队列 (默认) - 数字越大越先处理
 * const pq = new PriorityQueue((a, b) => a.priority > b.priority);
 * 
 * pq.enqueue({ task: '低优先级任务', priority: 1 });
 * pq.enqueue({ task: '紧急 Bug 修复', priority: 10 });
 * pq.enqueue({ task: '普通功能', priority: 5 });
 * 
 * console.log(pq.dequeue().task); // '紧急 Bug 修复'
 * console.log(pq.dequeue().task); // '普通功能'
 * console.log(pq.dequeue().task); // '低优先级任务'
 */
class PriorityQueue {
  constructor(comparator = (a, b) => a > b) {
    this.heap = [];
    this.comparator = comparator;
  }

  enqueue(item) {
    this.heap.push(item);
    this.bubbleUp(this.heap.length - 1);
  }

  dequeue() {
    if (this.heap.length === 0) return null;
    if (this.heap.length === 1) return this.heap.pop();
    const top = this.heap[0];
    this.heap[0] = this.heap.pop();
    this.sinkDown(0);
    return top;
  }

  bubbleUp(index) {
    while (index > 0) {
      const parentIndex = Math.floor((index - 1) / 2);
      if (this.comparator(this.heap[parentIndex], this.heap[index])) break;
      [this.heap[parentIndex], this.heap[index]] = [this.heap[index], this.heap[parentIndex]];
      index = parentIndex;
    }
  }

  sinkDown(index) {
    const length = this.heap.length;
    while (true) {
      let leftChildIndex = 2 * index + 1;
      let rightChildIndex = 2 * index + 2;
      let swapIndex = null;

      if (leftChildIndex < length) {
        if (!this.comparator(this.heap[index], this.heap[leftChildIndex])) {
          swapIndex = leftChildIndex;
        }
      }
      if (rightChildIndex < length) {
        const compareWith = swapIndex === null ? index : leftChildIndex;
        if (!this.comparator(this.heap[compareWith], this.heap[rightChildIndex])) {
          swapIndex = rightChildIndex;
        }
      }
      if (swapIndex === null) break;
      [this.heap[index], this.heap[swapIndex]] = [this.heap[swapIndex], this.heap[index]];
      index = swapIndex;
    }
  }
}
export default PriorityQueue;

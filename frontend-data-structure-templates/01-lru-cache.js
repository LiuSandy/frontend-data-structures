/**
 * LRU (最近最少使用) 缓存
 * 使用哈希表和双向链表实现，保证 O(1) 的操作时间复杂度。
 * 
 * 使用示例:
 * const cache = new LRUCache(3);
 * cache.put('a', 1); // 缓存: {a=1}
 * cache.put('b', 2); // 缓存: {a=1, b=2}
 * cache.put('c', 3); // 缓存: {a=1, b=2, c=3}
 * cache.get('a');    // 返回 1, 缓存: {b=2, c=3, a=1} (a 现在是最近使用的)
 * cache.put('d', 4); // 缓存: {c=3, a=1, d=4} (b 被淘汰，因为它是最近最少使用的)
 */
class Node {
  constructor(key, value) {
    this.key = key;
    this.value = value;
    this.prev = null;
    this.next = null;
  }
}

class LRUCache {
  constructor(capacity) {
    this.capacity = capacity;
    this.cache = new Map(); // key -> Node
    
    // 虚拟头节点和尾节点，用于避免边界情况
    this.head = new Node(null, null);
    this.tail = new Node(null, null);
    this.head.next = this.tail;
    this.tail.prev = this.head;
  }

  _removeNode(node) {
    node.prev.next = node.next;
    node.next.prev = node.prev;
  }

  _addNodeToHead(node) {
    node.prev = this.head;
    node.next = this.head.next;
    this.head.next.prev = node;
    this.head.next = node;
  }

  get(key) {
    if (!this.cache.has(key)) return -1;
    const node = this.cache.get(key);
    
    // 将访问的节点移动到头部（最近使用）
    this._removeNode(node);
    this._addNodeToHead(node);
    
    return node.value;
  }

  put(key, value) {
    if (this.cache.has(key)) {
      // 更新现有节点并移动到头部
      const node = this.cache.get(key);
      node.value = value;
      this._removeNode(node);
      this._addNodeToHead(node);
    } else {
      // 如果达到容量限制，淘汰最近最少使用的节点（尾节点的前一个节点）
      if (this.cache.size >= this.capacity) {
        const lruNode = this.tail.prev;
        this._removeNode(lruNode);
        this.cache.delete(lruNode.key);
      }
      // 将新节点添加到头部
      const newNode = new Node(key, value);
      this.cache.set(key, newNode);
      this._addNodeToHead(newNode);
    }
  }

  // 辅助方法，用于可视化缓存（从最近使用到最近最少使用）
  toArray() {
    const result = [];
    let curr = this.head.next;
    while (curr !== this.tail) {
      result.push({ key: curr.key, value: curr.value });
      curr = curr.next;
    }
    return result;
  }
}
export default LRUCache;

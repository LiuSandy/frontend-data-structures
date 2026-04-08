/**
 * 双向链表 (Doubly Linked List)
 * 
 * 使用示例 (撤销/重做功能):
 * const history = new DoublyLinkedList();
 * 
 * // 用户执行操作
 * history.push('输入 "H"');
 * history.push('输入 "e"');
 * history.push('输入 "l"');
 * 
 * // 用户点击撤销
 * const lastAction = history.undo();
 * console.log(`已撤销: ${lastAction.value}`); // 已撤销: 输入 "l"
 * 
 * // 用户点击重做
 * const redoAction = history.redo();
 * console.log(`已重做: ${redoAction.value}`); // 已重做: 输入 "l"
 */
class Node {
  constructor(value) {
    this.value = value;
    this.next = null;
    this.prev = null;
  }
}

class DoublyLinkedList {
  constructor() {
    this.head = null;
    this.tail = null;
    this.current = null; // 用于撤销/重做的指针
    this.length = 0;
  }

  push(value) {
    const newNode = new Node(value);
    
    // 如果我们在不在尾部时（即在某些撤销操作后）推送新状态，
    // 我们将丢弃“未来”的重做历史记录。
    if (this.current && this.current !== this.tail) {
      this.tail = this.current;
      this.tail.next = null;
      // 重新计算长度
      let count = 0;
      let curr = this.head;
      while (curr) { count++; curr = curr.next; }
      this.length = count;
    }

    if (!this.head) {
      this.head = newNode;
      this.tail = newNode;
      this.current = newNode;
    } else {
      this.tail.next = newNode;
      newNode.prev = this.tail;
      this.tail = newNode;
      this.current = newNode;
    }
    this.length++;
    return this;
  }

  undo() {
    if (!this.current) return null;
    const undoneNode = this.current;
    this.current = this.current.prev;
    return undoneNode;
  }

  redo() {
    if (!this.current && this.head) {
      this.current = this.head;
      return this.current;
    }
    if (this.current && this.current.next) {
      this.current = this.current.next;
      return this.current;
    }
    return null;
  }
}
export default DoublyLinkedList;

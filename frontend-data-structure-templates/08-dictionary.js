/**
 * 字典 (Dictionary)
 * 
 * 使用示例:
 * const dict = new Dictionary();
 * 
 * dict.set('user_1', { name: 'Alice', role: '管理员' });
 * dict.set('user_2', { name: 'Bob', role: '普通用户' });
 * 
 * console.log(dict.has('user_1')); // true
 * console.log(dict.get('user_1').name); // 'Alice'
 * 
 * console.log(dict.keys()); // ['user_1', 'user_2']
 * console.log(dict.values()); // [{...}, {...}]
 * 
 * dict.remove('user_2');
 * dict.clear();
 */
class Dictionary {
  constructor() {
    this.items = new Map();
  }

  set(key, value) {
    this.items.set(key, value);
  }

  get(key) {
    return this.items.get(key);
  }

  remove(key) {
    return this.items.delete(key);
  }

  has(key) {
    return this.items.has(key);
  }

  keys() {
    return Array.from(this.items.keys());
  }

  values() {
    return Array.from(this.items.values());
  }

  clear() {
    this.items.clear();
  }
}
export default Dictionary;

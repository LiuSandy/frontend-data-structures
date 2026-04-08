/**
 * 快速搜索前缀树 (Fast Search Trie)
 * 
 * 使用示例 (自动补全 / 预先输入):
 * const searchIndex = new FastSearchTrie();
 * 
 * // 索引一些数据
 * searchIndex.insert('apple', { id: 1, category: '水果' });
 * searchIndex.insert('application', { id: 2, category: '软件' });
 * searchIndex.insert('app', { id: 3, category: '软件' });
 * searchIndex.insert('banana', { id: 4, category: '水果' });
 * 
 * // 精确匹配搜索
 * console.log(searchIndex.search('app')); // { id: 3, category: '软件' }
 * 
 * // 前缀搜索 (自动补全)
 * const results = searchIndex.startsWith('app');
 * // 结果: 
 * // [
 * //   { word: 'app', data: { id: 3, ... } },
 * //   { word: 'apple', data: { id: 1, ... } },
 * //   { word: 'application', data: { id: 2, ... } }
 * // ]
 */
class TrieNode {
  constructor() {
    this.children = {};
    this.isEndOfWord = false;
    this.data = null;
  }
}

class FastSearchTrie {
  constructor() {
    this.root = new TrieNode();
  }

  insert(word, data) {
    let current = this.root;
    for (let i = 0; i < word.length; i++) {
      const char = word[i].toLowerCase();
      if (!current.children[char]) {
        current.children[char] = new TrieNode();
      }
      current = current.children[char];
    }
    current.isEndOfWord = true;
    current.data = data;
  }

  search(word) {
    let current = this.root;
    for (let i = 0; i < word.length; i++) {
      const char = word[i].toLowerCase();
      if (!current.children[char]) return null;
      current = current.children[char];
    }
    return current.isEndOfWord ? current.data : null;
  }

  startsWith(prefix) {
    let current = this.root;
    for (let i = 0; i < prefix.length; i++) {
      const char = prefix[i].toLowerCase();
      if (!current.children[char]) return [];
      current = current.children[char];
    }
    return this._collectAllWords(current, prefix);
  }

  _collectAllWords(node, prefix, results = []) {
    if (node.isEndOfWord) results.push({ word: prefix, data: node.data });
    for (const char in node.children) {
      this._collectAllWords(node.children[char], prefix + char, results);
    }
    return results;
  }
}
export default FastSearchTrie;

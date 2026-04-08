/**
 * 树转列表 / 列表转树 转换
 * 
 * 使用示例:
 * const tree = [{
 *   id: 1, name: '根节点', children: [
 *     { id: 2, name: '子节点 1' },
 *     { id: 3, name: '子节点 2' }
 *   ]
 * }];
 * 
 * const list = treeToList(tree);
 * // 结果: 
 * // [
 * //   { id: 1, name: '根节点', parentId: null },
 * //   { id: 2, name: '子节点 1', parentId: 1 },
 * //   { id: 3, name: '子节点 2', parentId: 1 }
 * // ]
 * 
 * const newTree = listToTree(list);
 * // 结果: 重建原始的树结构
 */
export function treeToList(tree) {
  const list = [];
  const traverse = (node, parentId = null) => {
    const { children, ...rest } = node;
    list.push({ ...rest, parentId });
    if (children && children.length > 0) {
      children.forEach(child => traverse(child, node.id));
    }
  };
  tree.forEach(node => traverse(node));
  return list;
}

export function listToTree(list) {
  const map = {};
  const roots = [];
  list.forEach(node => {
    map[node.id] = { ...node, children: [] };
  });
  list.forEach(node => {
    if (node.parentId !== null && map[node.parentId]) {
      map[node.parentId].children.push(map[node.id]);
    } else {
      roots.push(map[node.id]);
    }
  });
  return roots;
}

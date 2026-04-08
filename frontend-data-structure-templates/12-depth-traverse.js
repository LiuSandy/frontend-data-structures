/**
 * 图/树遍历 (DFS & BFS)
 * 
 * 使用示例:
 * const graph = {
 *   A: ['B', 'C'],
 *   B: ['D', 'E'],
 *   C: ['F'],
 *   D: [], E: [], F: []
 * };
 * 
 * // 深度优先搜索 (DFS)
 * // 在回溯之前尽可能深地探索每个分支
 * const dfsLog = [];
 * depthFirstSearch(graph, 'A', (node) => dfsLog.push(node));
 * console.log(dfsLog); // ['A', 'B', 'D', 'E', 'C', 'F']
 * 
 * // 广度优先搜索 (BFS)
 * // 在移动到下一深度级别的节点之前，探索当前深度的所有相邻节点
 * const bfsLog = [];
 * breadthFirstSearch(graph, 'A', (node) => bfsLog.push(node));
 * console.log(bfsLog); // ['A', 'B', 'C', 'D', 'E', 'F']
 */
export function depthFirstSearch(graph, startNode, callback) {
  const visited = new Set();
  
  function traverse(node) {
    if (visited.has(node)) return;
    visited.add(node);
    callback(node);
    
    const neighbors = graph[node] || [];
    for (const neighbor of neighbors) {
      traverse(neighbor);
    }
  }
  
  traverse(startNode);
}

export function breadthFirstSearch(graph, startNode, callback) {
  const visited = new Set();
  const queue = [startNode];
  visited.add(startNode);
  
  while (queue.length > 0) {
    const node = queue.shift();
    callback(node);
    
    const neighbors = graph[node] || [];
    for (const neighbor of neighbors) {
      if (!visited.has(neighbor)) {
        visited.add(neighbor);
        queue.push(neighbor);
      }
    }
  }
}

export interface TemplateDoc {
  structure: string;
  complexity: string;
  features: string[];
}

export interface Template {
  id: string;
  name: string;
  file: string;
  desc: string;
  docs: TemplateDoc;
}

export const templates: Template[] = [
  { 
    id: '01-lru-cache', 
    name: 'LRU 缓存', 
    file: '01-lru-cache.js', 
    desc: '可用作 API 缓存，淘汰最久未使用的数据。',
    docs: {
      structure: '哈希表 (Hash Map) + 双向链表 (Doubly Linked List)',
      complexity: '时间复杂度：O(1) 查询/更新；空间复杂度：O(N)',
      features: [
        '结合了哈希表的快速查找和双向链表的快速插入/删除特性。',
        '当缓存达到容量上限时，自动淘汰最久未使用（位于链表尾部）的数据。',
        '每次访问或更新数据时，将该数据节点移动到链表头部，保持其为“最近使用”状态。'
      ]
    }
  },
  { 
    id: '02-event-bus', 
    name: '事件中心', 
    file: '02-event-bus.js', 
    desc: '发布订阅模式，常用于跨组件通信。',
    docs: {
      structure: '哈希表 (Map/Object) + 数组 (Array)',
      complexity: '时间复杂度：O(1) 订阅，O(K) 派发 (K为监听器数量)；空间复杂度：O(N)',
      features: [
        '基于发布-订阅 (Publish-Subscribe) 模式。',
        '有效解耦组件，避免深层级的 Props 传递。',
        '使用数组存储同一事件的多个回调函数，触发时按顺序执行。'
      ]
    }
  },
  { 
    id: '03-state-machine', 
    name: '状态机', 
    file: '03-state-machine.js', 
    desc: '有限状态机，常用于复杂表单或流程控制。',
    docs: {
      structure: '有向图 (Directed Graph) / 状态映射表',
      complexity: '时间复杂度：O(1) 状态校验与流转；空间复杂度：O(V+E) (V为状态数，E为流转规则数)',
      features: [
        '通过预定义的状态和流转规则，严格控制程序的执行路径。',
        '避免出现非法状态，提升代码的健壮性和可维护性。',
        '非常适合多步表单、复杂交互逻辑或游戏状态管理。'
      ]
    }
  },
  { 
    id: '04-debounce-throttle', 
    name: '防抖与节流', 
    file: '04-debounce-throttle.js', 
    desc: '限制高频事件触发频率。',
    docs: {
      structure: '闭包 (Closure) + 定时器 (Timer)',
      complexity: '时间复杂度：O(1)；空间复杂度：O(1)',
      features: [
        '防抖 (Debounce)：在连续触发事件时，只在最后一次操作停止后才执行（适合搜索框输入）。',
        '节流 (Throttle)：在连续触发事件时，保证在规定时间内只执行一次（适合滚动、拖拽事件）。',
        '利用闭包保存定时器状态，避免污染全局变量。'
      ]
    }
  },
  { 
    id: '05-tree-to-list', 
    name: '树结构转数组', 
    file: '05-tree-to-list.js', 
    desc: '树形结构与扁平数组的相互转换。',
    docs: {
      structure: '树 (N-ary Tree) 与 扁平数组 (Array) + 哈希表 (Map)',
      complexity: '时间复杂度：O(N) 转换；空间复杂度：O(N)',
      features: [
        '利用哈希表建立 ID 索引，将 O(N²) 的嵌套循环查找优化为 O(N) 的线性扫描。',
        '在前端常用于处理后端返回的扁平化权限列表或部门数据，将其渲染为级联菜单或树形控件。',
        '支持反向操作（树转数组），通常通过深度优先遍历 (DFS) 实现。'
      ]
    }
  },
  { 
    id: '06-doubly-linked-list', 
    name: '双向链表', 
    file: '06-doubly-linked-list.js', 
    desc: '常用于实现撤销/重做功能。',
    docs: {
      structure: '节点 (Node) 组成的双向链表',
      complexity: '时间复杂度：O(1) 已知节点的插入/删除，O(N) 查找；空间复杂度：O(N)',
      features: [
        '每个节点同时保存前驱 (prev) 和后继 (next) 指针。',
        '相比单向链表，支持双向遍历，在删除或插入节点时无需再次遍历寻找前驱节点。',
        '在前端常用于实现撤销/重做 (Undo/Redo) 历史记录、轮播图状态管理等。'
      ]
    }
  },
  { 
    id: '07-priority-queue', 
    name: '优先队列', 
    file: '07-priority-queue.js', 
    desc: '基于堆实现，常用于任务调度。',
    docs: {
      structure: '二叉堆 (Binary Heap) / 数组模拟',
      complexity: '时间复杂度：O(log N) 插入/删除，O(1) 获取极值；空间复杂度：O(N)',
      features: [
        '底层通常使用数组来模拟完全二叉树，通过数学公式计算父子节点索引。',
        '保证每次出队的元素都是优先级最高（或最低）的，而不是按插入顺序。',
        '前端常用于 React Fiber 任务调度、复杂动画队列或并发请求控制。'
      ]
    }
  },
  { 
    id: '08-dictionary', 
    name: '字典', 
    file: '08-dictionary.js', 
    desc: '键值对存储，替代原生 Object。',
    docs: {
      structure: '哈希表 (Hash Map / Map 对象)',
      complexity: '时间复杂度：O(1) 增删改查；空间复杂度：O(N)',
      features: [
        '提供比原生 Object 更安全的键值对存储，避免原型链污染 (Prototype Pollution)。',
        '支持任意类型作为键（如果使用 ES6 Map）。',
        '常用于前端的多语言国际化 (i18n) 字典、数据缓存池或配置项管理。'
      ]
    }
  },
  { 
    id: '09-circular-queue', 
    name: '循环队列', 
    file: '09-circular-queue.js', 
    desc: '固定大小的队列，常用于日志缓冲。',
    docs: {
      structure: '固定长度的数组 (Fixed-size Array) + 头尾指针',
      complexity: '时间复杂度：O(1) 入队/出队；空间复杂度：O(K) (K为固定容量)',
      features: [
        '逻辑上首尾相连的环形结构，物理上是普通数组。',
        '通过取模运算 (modulo) 实现指针的循环移动。',
        '避免了普通队列出队时数组元素前移的 O(N) 开销，常用于前端的日志缓冲、弹幕队列等限制容量的场景。'
      ]
    }
  },
  { 
    id: '10-fast-search', 
    name: '带索引的快速查找', 
    file: '10-fast-search.js', 
    desc: 'Trie 树实现，用于前缀匹配和快速搜索。',
    docs: {
      structure: '字典树 / 前缀树 (Trie)',
      complexity: '时间复杂度：O(K) 查找 (K为字符串长度)；空间复杂度：较高，取决于字符集大小',
      features: [
        '利用字符串的公共前缀来减少查询时间，最大限度地减少无谓的字符串比较。',
        '相比于正则匹配或全量遍历，在海量词汇中进行前缀搜索的速度极快。',
        '前端常用于搜索框的输入提示 (Autocomplete)、敏感词过滤或拼写检查。'
      ]
    }
  },
  { 
    id: '11-merge-intervals', 
    name: '区间合并', 
    file: '11-merge-intervals.js', 
    desc: '合并重叠的区间，常用于日程管理。',
    docs: {
      structure: '排序数组 (Sorted Array)',
      complexity: '时间复杂度：O(N log N) 排序 + O(N) 合并；空间复杂度：O(N)',
      features: [
        '核心思想是先按照区间的起始位置进行排序，然后线性扫描合并重叠部分。',
        '通过比较当前区间的结束位置与下一个区间的起始位置来判断是否重叠。',
        '前端常用于日历组件的日程冲突检测、时间轴的空闲时间段计算等。'
      ]
    }
  },
  { 
    id: '12-depth-traverse', 
    name: '深度遍历工具', 
    file: '12-depth-traverse.js', 
    desc: '图或树的深度优先(DFS)和广度优先(BFS)遍历。',
    docs: {
      structure: '栈 (Stack) / 队列 (Queue) + 集合 (Set)',
      complexity: '时间复杂度：O(V + E) (V为节点数，E为边数)；空间复杂度：O(V)',
      features: [
        '深度优先搜索 (DFS) 使用栈（或递归）实现，优先向深处探索；广度优先搜索 (BFS) 使用队列实现，按层级探索。',
        '使用 Set 记录已访问节点，防止在有环图中陷入死循环。',
        '前端常用于分析模块依赖关系、深拷贝复杂对象、DOM 树遍历等。'
      ]
    }
  }
];

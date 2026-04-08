'use client';

import { useState, useEffect } from 'react';
import LRUCache from '@/frontend-data-structure-templates/01-lru-cache';
import EventBus from '@/frontend-data-structure-templates/02-event-bus';
import StateMachine from '@/frontend-data-structure-templates/03-state-machine';
import { debounce, throttle } from '@/frontend-data-structure-templates/04-debounce-throttle';
import { treeToList, listToTree } from '@/frontend-data-structure-templates/05-tree-to-list';
import DoublyLinkedList from '@/frontend-data-structure-templates/06-doubly-linked-list';
import PriorityQueue from '@/frontend-data-structure-templates/07-priority-queue';
import Dictionary from '@/frontend-data-structure-templates/08-dictionary';
import CircularQueue from '@/frontend-data-structure-templates/09-circular-queue';
import FastSearchTrie from '@/frontend-data-structure-templates/10-fast-search';
import { mergeIntervals } from '@/frontend-data-structure-templates/11-merge-intervals';
import { depthFirstSearch, breadthFirstSearch } from '@/frontend-data-structure-templates/12-depth-traverse';

// --- Utility Generators for Realistic Data ---

const generateRandomTree = (depth = 3, maxChildren = 3, currentId = { val: 1 }): any[] => {
  if (depth === 0) return [];
  const numChildren = Math.floor(Math.random() * maxChildren) + 1;
  return Array.from({ length: numChildren }).map(() => {
    const id = currentId.val++;
    return {
      id,
      name: `分类 ${id}`,
      children: generateRandomTree(depth - 1, maxChildren, currentId)
    };
  });
};

const generateRandomIntervals = (count = 8) => {
  return Array.from({ length: count }).map(() => {
    const start = Math.floor(Math.random() * 20);
    const duration = Math.floor(Math.random() * 5) + 1;
    return [start, start + duration];
  });
};

const generateRandomGraph = (numNodes = 6) => {
  const nodes = Array.from({ length: numNodes }).map((_, i) => String.fromCharCode(65 + i));
  const graph: Record<string, string[]> = {};
  nodes.forEach(n => graph[n] = []);
  nodes.forEach(n => {
    const numEdges = Math.floor(Math.random() * 3) + 1;
    for(let i = 0; i < numEdges; i++) {
      const target = nodes[Math.floor(Math.random() * nodes.length)];
      if (target !== n && !graph[n].includes(target)) {
        graph[n].push(target);
      }
    }
  });
  return { graph, startNode: nodes[0] };
};

const generateRandomTasks = (count = 5) => {
  const actions = ['修复 Bug', '编写测试', '部署应用', '更新文档', '重构代码', '审查 PR'];
  return Array.from({ length: count }).map(() => ({
    task: `${actions[Math.floor(Math.random() * actions.length)]} #${Math.floor(Math.random() * 1000)}`,
    priority: Math.floor(Math.random() * 10) + 1
  }));
};

const generateRandomProfiles = (count = 3) => {
  const names = ['张三', '李四', '王五', '赵六', '钱七', '孙八'];
  const roles = ['管理员', '普通用户', '编辑', '访客'];
  return Array.from({ length: count }).map((_, i) => ({
    key: `user_${Date.now()}_${i}`,
    value: {
      name: names[Math.floor(Math.random() * names.length)],
      role: roles[Math.floor(Math.random() * roles.length)],
      active: Math.random() > 0.5
    }
  }));
};

const generateDictionaryWords = () => [
  'apple', 'application', 'app', 'banana', 'band', 'bandwidth', 
  'cat', 'caterpillar', 'dog', 'dodge', 'react', 'redux', 'router',
  'javascript', 'typescript', 'java', 'node', 'nextjs', 'nest'
];

// --- Main Component ---

export default function InteractiveDemo({ id }: { id: string }) {
  // Demo 1: LRU Cache
  const [lru, setLru] = useState(() => new LRUCache(3));
  const [lruLog, setLruLog] = useState<string[]>([]);
  const [lruState, setLruState] = useState<any[]>([]);
  const [lruKey, setLruKey] = useState('');
  const [lruVal, setLruVal] = useState('');

  // Demo 2: Event Bus
  const [eventBus] = useState(() => new EventBus());
  const [busLog, setBusLog] = useState<string[]>([]);

  // Demo 3: State Machine
  const [sm] = useState(() => new StateMachine('idle', {
    idle: { FETCH: 'loading' },
    loading: { RESOLVE: 'success', REJECT: 'error' },
    success: { RESET: 'idle' },
    error: { RETRY: 'loading', RESET: 'idle' }
  }));
  const [smState, setSmState] = useState(sm.getState());

  // Demo 4: Debounce/Throttle
  const [dbCount, setDbCount] = useState(0);
  const [thCount, setThCount] = useState(0);
  const [rawCount, setRawCount] = useState(0);
  
  const [dbFunc] = useState(() => debounce(() => setDbCount((c: number) => c + 1), 500));
  const [thFunc] = useState(() => throttle(() => setThCount((c: number) => c + 1), 1000));

  // Demo 5: Tree/List
  const [treeData, setTreeData] = useState(() => [{ id: 1, name: '根节点', children: [{ id: 2, name: '子节点 1' }, { id: 3, name: '子节点 2' }] }]);
  const [treeListResult, setTreeListResult] = useState('');

  // Demo 6: Doubly Linked List
  const [dll] = useState(() => new DoublyLinkedList());
  const [dllItems, setDllItems] = useState<any[]>([]);

  // Demo 7: Priority Queue
  const [pq] = useState(() => new PriorityQueue((a: any, b: any) => a.priority > b.priority));
  const [pqItems, setPqItems] = useState<any[]>([]);

  // Demo 8: Dictionary
  const [dict] = useState(() => new Dictionary());
  const [dictLog, setDictLog] = useState<string[]>([]);

  // Demo 9: Circular Queue
  const [cq] = useState(() => new CircularQueue(5));
  const [cqItems, setCqItems] = useState<any[]>([]);

  // Demo 10: Fast Search
  const [trie] = useState(() => {
    const t = new FastSearchTrie();
    t.insert('apple', { id: 1 });
    t.insert('app', { id: 2 });
    t.insert('application', { id: 3 });
    t.insert('banana', { id: 4 });
    return t;
  });
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState<any[]>([]);

  // Demo 11: Merge Intervals
  const [intervals, setIntervals] = useState([[1, 3], [2, 6], [8, 10], [15, 18]]);
  const [mergedIntervals, setMergedIntervals] = useState<any[]>([]);

  // Demo 12: Depth Traverse
  const [graphData, setGraphData] = useState<Record<string, string[]>>({
    A: ['B', 'C'], B: ['D', 'E'], C: ['F'], D: [], E: [], F: []
  });
  const [startNode, setStartNode] = useState('A');
  const [traverseLog, setTraverseLog] = useState<string[]>([]);

  useEffect(() => {
    if (id === '02-event-bus') {
      const handler = (msg: string) => setBusLog(prev => [...prev, `已接收: ${msg}`]);
      eventBus.on('message', handler);
      return () => eventBus.off('message', handler);
    }
  }, [id, eventBus]);

  const renderDemo = () => {
    switch (id) {
      case '01-lru-cache':
        return (
          <div className="space-y-4">
            <p className="text-sm text-gray-400">容量：3。尝试添加超过 3 个项目以查看淘汰效果。</p>
            <div className="flex gap-2 flex-wrap">
              <input type="text" placeholder="键" value={lruKey} onChange={e => setLruKey(e.target.value)} className="px-3 py-2 bg-gray-800 rounded border border-gray-700 text-white w-24" />
              <input type="text" placeholder="值" value={lruVal} onChange={e => setLruVal(e.target.value)} className="px-3 py-2 bg-gray-800 rounded border border-gray-700 text-white w-24" />
              <button onClick={() => {
                if(lru && lruKey) {
                  lru.put(lruKey, lruVal);
                  setLruLog(prev => [`存入 (${lruKey}, ${lruVal})`, ...prev]);
                  setLruState(lru.toArray());
                  setLruKey(''); setLruVal('');
                }
              }} className="px-4 py-2 bg-blue-600 hover:bg-blue-700 rounded text-white">存入</button>
              <button onClick={() => {
                if(lru && lruKey) {
                  const val = lru.get(lruKey);
                  setLruLog(prev => [`获取 ${lruKey} => ${val}`, ...prev]);
                  setLruState(lru.toArray());
                }
              }} className="px-4 py-2 bg-gray-700 hover:bg-gray-600 rounded text-white">获取</button>
              
              <div className="w-px h-10 bg-gray-700 mx-2"></div>
              
              <button onClick={() => {
                const keys = ['user_1', 'user_2', 'user_3', 'user_4', 'user_5'];
                const k = keys[Math.floor(Math.random() * keys.length)];
                const v = `data_${Math.floor(Math.random() * 1000)}`;
                lru.put(k, v);
                setLruLog(prev => [`[自动] 存入 (${k}, ${v})`, ...prev]);
                setLruState(lru.toArray());
              }} className="px-4 py-2 bg-purple-600 hover:bg-purple-700 rounded text-white">
                模拟 API 缓存
              </button>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="bg-gray-900 p-4 rounded h-40 overflow-y-auto font-mono text-sm border border-gray-800">
                <div className="text-gray-500 mb-2">操作日志：</div>
                {lruLog.map((log, i) => <div key={i} className="text-gray-300">{log}</div>)}
              </div>
              <div className="bg-gray-900 p-4 rounded h-40 overflow-y-auto font-mono text-sm border border-gray-800">
                <div className="text-gray-500 mb-2">当前缓存状态（最近使用 -{'>'} 最久未使用）：</div>
                <div className="flex flex-col gap-2">
                  {lruState.map((item, i) => (
                    <div key={i} className="flex items-center gap-2">
                      <div className={`px-3 py-1 rounded border \${i === 0 ? 'bg-green-900/20 border-green-500 text-green-400' : i === lruState.length - 1 ? 'bg-red-900/20 border-red-500 text-red-400' : 'bg-gray-800 border-gray-700 text-gray-300'}`}>
                        {item.key}: {item.value}
                      </div>
                      {i === 0 && <span className="text-xs text-green-500">← 头部 (最近使用)</span>}
                      {i === lruState.length - 1 && i !== 0 && <span className="text-xs text-red-500">← 尾部 (最久未使用)</span>}
                    </div>
                  ))}
                  {lruState.length === 0 && <div className="text-gray-600 italic">缓存为空</div>}
                </div>
              </div>
            </div>
          </div>
        );
      case '02-event-bus':
        return (
          <div className="space-y-4">
            <div className="flex gap-2">
              <button onClick={() => eventBus.emit('message', `当前时间 ${new Date().toLocaleTimeString()}`)} className="px-4 py-2 bg-blue-600 hover:bg-blue-700 rounded text-white">
                发布事件
              </button>
              <button onClick={() => {
                const events = ['用户已登录', '数据已同步', '支付已处理', '发生错误'];
                events.forEach((e, i) => {
                  setTimeout(() => eventBus.emit('message', `[系统] ${e}`), i * 300);
                });
              }} className="px-4 py-2 bg-purple-600 hover:bg-purple-700 rounded text-white">
                模拟系统事件
              </button>
            </div>
            <div className="bg-gray-900 p-4 rounded h-40 overflow-y-auto font-mono text-sm border border-gray-800">
              {busLog.map((log, i) => <div key={i} className="text-gray-300">{log}</div>)}
            </div>
          </div>
        );
      case '03-state-machine':
        return (
          <div className="space-y-4">
            <div className="flex items-center gap-4">
              <span className="text-gray-400">当前状态：</span>
              <span className="px-3 py-1 bg-gray-800 text-blue-400 rounded font-mono font-bold">{smState}</span>
            </div>
            <div className="flex gap-2 flex-wrap">
              {['FETCH', 'RESOLVE', 'REJECT', 'RETRY', 'RESET'].map(action => (
                <button key={action} onClick={() => {
                  try {
                    sm.transition(action);
                    setSmState(sm.getState());
                  } catch (e: any) {
                    alert(e.message);
                  }
                }} className="px-4 py-2 bg-gray-700 hover:bg-gray-600 rounded text-white text-sm">
                  {action}
                </button>
              ))}
              <div className="w-px h-10 bg-gray-700 mx-2"></div>
              <button onClick={() => {
                const flows = [
                  ['FETCH', 'RESOLVE', 'RESET'],
                  ['FETCH', 'REJECT', 'RETRY', 'RESOLVE', 'RESET']
                ];
                const flow = flows[Math.floor(Math.random() * flows.length)];
                let i = 0;
                const interval = setInterval(() => {
                  if (i >= flow.length) return clearInterval(interval);
                  try {
                    sm.transition(flow[i]);
                    setSmState(sm.getState());
                  } catch(e) {}
                  i++;
                }, 600);
              }} className="px-4 py-2 bg-purple-600 hover:bg-purple-700 rounded text-white text-sm">
                模拟随机流程
              </button>
            </div>
          </div>
        );
      case '04-debounce-throttle':
        return (
          <div className="space-y-6">
            <div 
              onMouseMove={() => {
                setRawCount(c => c + 1);
                dbFunc();
                thFunc();
              }}
              className="w-full h-32 bg-gray-800 border-2 border-dashed border-gray-600 rounded-lg flex items-center justify-center cursor-crosshair hover:bg-gray-700 transition-colors"
            >
              <span className="text-gray-400 pointer-events-none">在这里快速移动鼠标！</span>
            </div>
            <div className="grid grid-cols-3 gap-4">
              <div className="bg-gray-800 p-4 rounded-lg border border-gray-700">
                <div className="text-gray-400 text-sm mb-1">原始事件</div>
                <div className="text-2xl font-bold text-white">{rawCount}</div>
              </div>
              <div className="bg-gray-800 p-4 rounded-lg border border-gray-700">
                <div className="text-gray-400 text-sm mb-1">防抖 (500ms)</div>
                <div className="text-2xl font-bold text-blue-400">{dbCount}</div>
              </div>
              <div className="bg-gray-800 p-4 rounded-lg border border-gray-700">
                <div className="text-gray-400 text-sm mb-1">节流 (1000ms)</div>
                <div className="text-2xl font-bold text-green-400">{thCount}</div>
              </div>
            </div>
          </div>
        );
      case '05-tree-to-list':
        return (
          <div className="space-y-4">
            <div className="flex gap-4">
              <button onClick={() => setTreeListResult(JSON.stringify(treeToList(treeData), null, 2))} className="px-4 py-2 bg-blue-600 hover:bg-blue-700 rounded text-white">
                树转数组
              </button>
              <button onClick={() => setTreeListResult(JSON.stringify(listToTree(treeToList(treeData)), null, 2))} className="px-4 py-2 bg-gray-700 hover:bg-gray-600 rounded text-white">
                数组转树
              </button>
              <button onClick={() => {
                setTreeData(generateRandomTree(3, 3));
                setTreeListResult('');
              }} className="px-4 py-2 bg-purple-600 hover:bg-purple-700 rounded text-white">
                生成复杂树
              </button>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <div className="text-sm text-gray-400 mb-2">原始树：</div>
                <pre className="bg-gray-900 p-4 rounded text-sm text-gray-300 overflow-auto h-64 border border-gray-800">
                  {JSON.stringify(treeData, null, 2)}
                </pre>
              </div>
              <div>
                <div className="text-sm text-gray-400 mb-2">结果：</div>
                <pre className="bg-gray-900 p-4 rounded text-sm text-green-400 overflow-auto h-64 border border-gray-800">
                  {treeListResult || '点击上方按钮'}
                </pre>
              </div>
            </div>
          </div>
        );
      case '06-doubly-linked-list':
        return (
          <div className="space-y-4">
            <div className="flex gap-2">
              <button onClick={() => {
                dll.push(`操作 ${dll.length + 1}`);
                const items = [];
                let curr = dll.head;
                while(curr) { items.push(curr.value); curr = curr.next; }
                setDllItems(items);
              }} className="px-4 py-2 bg-blue-600 hover:bg-blue-700 rounded text-white">执行 (Push)</button>
              <button onClick={() => {
                dll.undo();
                const items = [];
                let curr = dll.head;
                while(curr) { items.push(curr.value); curr = curr.next; }
                setDllItems(items);
              }} className="px-4 py-2 bg-gray-700 hover:bg-gray-600 rounded text-white">撤销</button>
              <button onClick={() => {
                dll.redo();
                const items = [];
                let curr = dll.head;
                while(curr) { items.push(curr.value); curr = curr.next; }
                setDllItems(items);
              }} className="px-4 py-2 bg-gray-700 hover:bg-gray-600 rounded text-white">重做</button>
              <button onClick={() => {
                const words = ['Hello', ' ', 'World', '!', ' ', 'How', ' ', 'are', ' ', 'you?'];
                words.forEach(w => dll.push(`输入了 "${w}"`));
                const items = [];
                let curr = dll.head;
                while(curr) { items.push(curr.value); curr = curr.next; }
                setDllItems(items);
              }} className="px-4 py-2 bg-purple-600 hover:bg-purple-700 rounded text-white">
                模拟打字过程
              </button>
            </div>
            <div className="flex gap-2 flex-wrap">
              {dllItems.map((item, i) => {
                // Find index of current pointer
                let currIdx = -1;
                let c = dll.head;
                let idx = 0;
                while(c) { if(c === dll.current) currIdx = idx; c = c.next; idx++; }
                
                const isCurrent = i === currIdx;
                const isUndone = i > currIdx;

                return (
                  <div key={i} className="flex items-center">
                    <div className={`px-3 py-1 border rounded relative ${isCurrent ? 'bg-blue-900/40 border-blue-500 text-blue-300' : isUndone ? 'bg-gray-800/50 border-gray-700 text-gray-600 line-through' : 'bg-gray-800 border-gray-700 text-gray-200'}`}>
                      {item}
                      {isCurrent && <span className="absolute -top-3 -right-2 text-[10px] bg-blue-500 text-white px-1 rounded">当前</span>}
                    </div>
                    {i < dllItems.length - 1 && <span className={`mx-2 ${isUndone ? 'text-gray-700' : 'text-gray-500'}`}>↔</span>}
                  </div>
                );
              })}
              {dllItems.length === 0 && <div className="text-gray-500 italic">列表为空</div>}
            </div>
          </div>
        );
      case '07-priority-queue':
        return (
          <div className="space-y-4">
            <div className="flex gap-2">
              <button onClick={() => {
                const priority = Math.floor(Math.random() * 10);
                pq.enqueue({ task: `任务 P${priority}`, priority });
                setPqItems([...pq.heap]);
              }} className="px-4 py-2 bg-blue-600 hover:bg-blue-700 rounded text-white">添加随机任务</button>
              <button onClick={() => {
                pq.dequeue();
                setPqItems([...pq.heap]);
              }} className="px-4 py-2 bg-gray-700 hover:bg-gray-600 rounded text-white">处理最高优先级任务</button>
              <button onClick={() => {
                const tasks = generateRandomTasks(5);
                tasks.forEach(t => pq.enqueue(t));
                setPqItems([...pq.heap]);
              }} className="px-4 py-2 bg-purple-600 hover:bg-purple-700 rounded text-white">
                生成批量任务
              </button>
            </div>
            <div className="bg-gray-900 p-4 rounded border border-gray-800">
              <div className="text-sm text-gray-400 mb-2">当前堆（数字越大优先级越高）：</div>
              <div className="flex gap-2 flex-wrap">
                {pqItems.map((item, i) => (
                  <div key={i} className="px-3 py-1 bg-gray-800 border border-gray-700 rounded text-gray-200 flex gap-2 items-center">
                    <span>{item.task}</span>
                    <span className="bg-blue-900 text-blue-300 text-xs px-2 py-0.5 rounded-full">P{item.priority}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        );
      case '08-dictionary':
        return (
          <div className="space-y-4">
            <div className="flex gap-2">
              <button onClick={() => {
                dict.set(`key_${Date.now() % 1000}`, `val_${Math.random().toString(36).substring(7)}`);
                setDictLog([`键列表: ${dict.keys().join(', ')}`]);
              }} className="px-4 py-2 bg-blue-600 hover:bg-blue-700 rounded text-white">随机设置</button>
              <button onClick={() => {
                dict.clear();
                setDictLog(['字典已清空']);
              }} className="px-4 py-2 bg-red-600 hover:bg-red-700 rounded text-white">清空</button>
              <button onClick={() => {
                const profiles = generateRandomProfiles(3);
                profiles.forEach(p => dict.set(p.key, p.value));
                setDictLog([`添加了 ${profiles.length} 个资料。总键数: ${dict.keys().length}`, ...dictLog]);
              }} className="px-4 py-2 bg-purple-600 hover:bg-purple-700 rounded text-white">
                生成用户资料
              </button>
            </div>
            <div className="bg-gray-900 p-4 rounded h-40 overflow-y-auto font-mono text-sm border border-gray-800 text-gray-300">
              {dictLog.map((log, i) => <div key={i} className="mb-1">{log}</div>)}
              {dictLog.length === 0 && '空'}
            </div>
          </div>
        );
      case '09-circular-queue':
        return (
          <div className="space-y-4">
            <p className="text-sm text-gray-400">容量：5。适用于固定大小的缓冲区。</p>
            <div className="flex gap-2">
              <button onClick={() => {
                const success = cq.enqueue(`日志 ${Date.now() % 1000}`);
                if (!success) alert('队列已满！');
                setCqItems([...cq.queue]);
              }} className="px-4 py-2 bg-blue-600 hover:bg-blue-700 rounded text-white">入队</button>
              <button onClick={() => {
                cq.dequeue();
                setCqItems([...cq.queue]);
              }} className="px-4 py-2 bg-gray-700 hover:bg-gray-600 rounded text-white">出队</button>
              <button onClick={() => {
                const logs = ['[INFO] 启动', '[WARN] CPU过高', '[ERROR] 内存溢出', '[INFO] 重启', '[INFO] 正常', '[INFO] 同步'];
                logs.forEach(l => {
                  if (cq.isFull()) cq.dequeue(); // Auto-evict oldest if full
                  cq.enqueue(l);
                });
                setCqItems([...cq.queue]);
              }} className="px-4 py-2 bg-purple-600 hover:bg-purple-700 rounded text-white">
                模拟日志爆发
              </button>
            </div>
            <div className="flex gap-2 flex-wrap">
              {cqItems.map((item, i) => (
                <div key={i} className={`w-24 h-24 flex items-center justify-center border rounded \${cq.head === i ? 'border-green-500 bg-green-900/20' : cq.tail === i ? 'border-blue-500 bg-blue-900/20' : 'border-gray-700 bg-gray-800'}`}>
                  <span className="text-xs text-gray-300 text-center break-all px-1">{item || '空'}</span>
                </div>
              ))}
            </div>
          </div>
        );
      case '10-fast-search':
        return (
          <div className="space-y-4">
            <div className="flex items-center gap-4">
              <button onClick={() => {
                const words = generateDictionaryWords();
                words.forEach(w => trie.insert(w, { id: Math.random().toString(36).substring(7), type: 'dict_word' }));
                alert(`已加载 ${words.length} 个词汇！尝试搜索 "app" 或 "cat"`);
              }} className="px-4 py-2 bg-purple-600 hover:bg-purple-700 rounded text-white text-sm">
                加载大型字典
              </button>
              <p className="text-sm text-gray-400">已索引词汇：apple, app, application, banana...</p>
            </div>
            <input 
              type="text" 
              placeholder="输入前缀进行搜索..." 
              value={searchQuery}
              onChange={e => {
                setSearchQuery(e.target.value);
                setSearchResults(e.target.value ? trie.startsWith(e.target.value) : []);
              }}
              className="w-full px-4 py-2 bg-gray-800 rounded border border-gray-700 text-white focus:outline-none focus:border-blue-500"
            />
            <div className="bg-gray-900 p-4 rounded min-h-[100px] border border-gray-800">
              {searchResults.length > 0 ? (
                <ul className="list-disc pl-5 text-gray-300">
                  {searchResults.map((res, i) => <li key={i}>{res.word} <span className="text-gray-500 text-xs">(ID: {res.data.id})</span></li>)}
                </ul>
              ) : (
                <span className="text-gray-500">无结果</span>
              )}
            </div>
          </div>
        );
      case '11-merge-intervals':
        return (
          <div className="space-y-4">
            <div className="flex gap-2">
              <button onClick={() => {
                setMergedIntervals(mergeIntervals([...intervals]));
              }} className="px-4 py-2 bg-blue-600 hover:bg-blue-700 rounded text-white">合并区间</button>
              <button onClick={() => {
                const newIntervals = generateRandomIntervals(8);
                setIntervals(newIntervals);
                setMergedIntervals([]);
              }} className="px-4 py-2 bg-purple-600 hover:bg-purple-700 rounded text-white">
                生成随机日程
              </button>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-gray-900 p-4 rounded border border-gray-800">
                <div className="text-sm text-gray-400 mb-2">原始区间：</div>
                <div className="text-gray-300 font-mono">{JSON.stringify(intervals)}</div>
              </div>
              <div className="bg-gray-900 p-4 rounded border border-gray-800">
                <div className="text-sm text-gray-400 mb-2">合并后：</div>
                <div className="text-green-400 font-mono">{JSON.stringify(mergedIntervals)}</div>
              </div>
            </div>
          </div>
        );
      case '12-depth-traverse':
        return (
          <div className="space-y-4">
            <div className="flex gap-2">
              <button onClick={() => {
                const log: string[] = [];
                depthFirstSearch(graphData, startNode, (node: string) => log.push(node));
                setTraverseLog(['DFS: ' + log.join(' -> ')]);
              }} className="px-4 py-2 bg-blue-600 hover:bg-blue-700 rounded text-white">运行 DFS</button>
              <button onClick={() => {
                const log: string[] = [];
                breadthFirstSearch(graphData, startNode, (node: string) => log.push(node));
                setTraverseLog(['BFS: ' + log.join(' -> ')]);
              }} className="px-4 py-2 bg-gray-700 hover:bg-gray-600 rounded text-white">运行 BFS</button>
              <button onClick={() => {
                const { graph: newGraph, startNode: newStart } = generateRandomGraph(8);
                setGraphData(newGraph);
                setStartNode(newStart);
                setTraverseLog([]);
              }} className="px-4 py-2 bg-purple-600 hover:bg-purple-700 rounded text-white">
                生成随机图
              </button>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-gray-900 p-4 rounded border border-gray-800 text-gray-300 font-mono text-sm overflow-auto h-32">
                <div className="text-gray-500 mb-1">图结构：</div>
                {Object.entries(graphData).map(([node, edges]) => (
                  <div key={node}>{node} {'->'} {edges.join(', ') || '无'}</div>
                ))}
              </div>
              <div className="bg-gray-900 p-4 rounded border border-gray-800 text-green-400 font-mono text-sm overflow-auto h-32">
                <div className="text-gray-500 mb-1">遍历结果：</div>
                {traverseLog[0] || '点击按钮进行遍历'}
              </div>
            </div>
          </div>
        );
      default:
        return <div>选择一个模板</div>;
    }
  };

  return (
    <div className="bg-gray-950 p-6 rounded-xl border border-gray-800 mt-6">
      <h3 className="text-lg font-medium text-white mb-4 flex items-center gap-2">
        <span className="w-2 h-2 rounded-full bg-green-500"></span>
        交互演示
      </h3>
      {renderDemo()}
    </div>
  );
}

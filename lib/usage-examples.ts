export const usageExamples: Record<string, string> = {
  '01-lru-cache': `import React, { useState, useEffect } from 'react';
import LRUCache from './01-lru-cache';

// 实际应用场景：缓存 API 响应以避免重复的网络请求
const apiCache = new LRUCache(50); // 最多缓存 50 个响应

export default function UserProfile({ userId }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const fetchUser = async () => {
      // 1. 首先检查缓存
      const cachedData = apiCache.get(userId);
      if (cachedData !== -1) {
        setUser(cachedData);
        return;
      }

      // 2. 如果缓存中没有，则从 API 获取
      setLoading(true);
      try {
        const res = await fetch(\`/api/users/\${userId}\`);
        const data = await res.json();
        
        // 3. 存入缓存以供将来使用
        apiCache.put(userId, data);
        setUser(data);
      } finally {
        setLoading(false);
      }
    };

    fetchUser();
  }, [userId]);

  if (loading) return <div>加载中...</div>;
  if (!user) return null;
  return <div>{user.name}</div>;
}`,
  '02-event-bus': `import React, { useEffect, useState } from 'react';
import EventBus from './02-event-bus';

// 全局事件总线实例
export const globalBus = new EventBus();

// 组件 A：发布者（例如，一个嵌套很深的“加入购物车”按钮）
export function ProductCard({ product }) {
  const handleAddToCart = () => {
    globalBus.emit('cart:add', product);
  };
  return <button onClick={handleAddToCart}>加入购物车</button>;
}

// 组件 B：订阅者（例如，头部导航的购物车图标）
export function HeaderCart() {
  const [cartCount, setCartCount] = useState(0);

  useEffect(() => {
    const onAdd = (product) => {
      setCartCount(c => c + 1);
      console.log('已添加：', product.name);
    };
    
    globalBus.on('cart:add', onAdd);
    
    // 组件卸载时清理订阅
    return () => globalBus.off('cart:add', onAdd);
  }, []);

  return <div>购物车商品数：{cartCount}</div>;
}`,
  '03-state-machine': `import React, { useState } from 'react';
import StateMachine from './03-state-machine';

// 实际应用场景：多步骤结账表单
const checkoutMachine = new StateMachine('cart', {
  cart: { PROCEED: 'shipping' },
  shipping: { BACK: 'cart', SUBMIT: 'payment' },
  payment: { BACK: 'shipping', SUCCESS: 'completed', FAIL: 'error' },
  error: { RETRY: 'payment', CANCEL: 'cart' },
  completed: {} // 终态
});

export default function CheckoutFlow() {
  const [step, setStep] = useState(checkoutMachine.getState());

  const handleTransition = (action) => {
    try {
      checkoutMachine.transition(action);
      setStep(checkoutMachine.getState());
    } catch (err) {
      console.error("无效的转换");
    }
  };

  return (
    <div>
      <h2>当前步骤：{step}</h2>
      
      {step === 'cart' && <button onClick={() => handleTransition('PROCEED')}>去结账</button>}
      
      {step === 'shipping' && (
        <>
          <button onClick={() => handleTransition('BACK')}>返回购物车</button>
          <button onClick={() => handleTransition('SUBMIT')}>继续支付</button>
        </>
      )}
      
      {step === 'payment' && (
        <>
          <button onClick={() => handleTransition('BACK')}>返回配送信息</button>
          <button onClick={() => handleTransition('SUCCESS')}>模拟支付成功</button>
          <button onClick={() => handleTransition('FAIL')}>模拟支付失败</button>
        </>
      )}
    </div>
  );
}`,
  '04-debounce-throttle': `import React, { useState, useEffect, useMemo } from 'react';
import { debounce, throttle } from './04-debounce-throttle';

export default function SearchAndScroll() {
  const [query, setQuery] = useState('');
  const [scrollPos, setScrollPos] = useState(0);

  // 实际应用场景 1：防抖 API 搜索请求
  const searchApi = useMemo(() => debounce((q) => {
    console.log('正在获取结果：', q);
    // fetch(\`/api/search?q=\${q}\`)
  }, 500), []);

  const handleSearchChange = (e) => {
    setQuery(e.target.value);
    searchApi(e.target.value);
  };

  // 实际应用场景 2：节流滚动事件监听器
  useEffect(() => {
    const handleScroll = throttle(() => {
      setScrollPos(window.scrollY);
    }, 200); // 每 200ms 最多更新一次

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div style={{ height: '200vh' }}>
      <input 
        type="text" 
        value={query} 
        onChange={handleSearchChange} 
        placeholder="搜索..." 
      />
      <div style={{ position: 'fixed', top: 10, right: 10 }}>
        滚动位置：{scrollPos}px
      </div>
    </div>
  );
}`,
  '05-tree-to-list': `import React, { useState, useEffect } from 'react';
import { treeToList, listToTree } from './05-tree-to-list';

// 实际应用场景：从扁平数据库表渲染嵌套文件夹结构
const flatDatabaseRecords = [
  { id: 1, name: 'src', parentId: null },
  { id: 2, name: 'components', parentId: 1 },
  { id: 3, name: 'Button.tsx', parentId: 2 },
  { id: 4, name: 'utils', parentId: 1 },
  { id: 5, name: 'format.ts', parentId: 4 },
];

export default function FileExplorer() {
  const [fileTree, setFileTree] = useState([]);

  useEffect(() => {
    // 将扁平的数据库记录转换为嵌套树以供 UI 渲染
    const tree = listToTree(flatDatabaseRecords);
    setFileTree(tree);
  }, []);

  const renderTree = (nodes) => (
    <ul style={{ paddingLeft: 20 }}>
      {nodes.map(node => (
        <li key={node.id}>
          {node.name}
          {node.children && node.children.length > 0 && renderTree(node.children)}
        </li>
      ))}
    </ul>
  );

  return (
    <div>
      <h3>项目文件</h3>
      {renderTree(fileTree)}
    </div>
  );
}`,
  '06-doubly-linked-list': `import React, { useState, useRef } from 'react';
import DoublyLinkedList from './06-doubly-linked-list';

// 实际应用场景：文本编辑器撤销/重做历史
export default function TextEditor() {
  const [text, setText] = useState('');
  const history = useRef(new DoublyLinkedList());
  const [canUndo, setCanUndo] = useState(false);
  const [canRedo, setCanRedo] = useState(false);

  const handleChange = (e) => {
    const newText = e.target.value;
    // 在更新前将状态保存到历史记录
    history.current.push(newText);
    setText(newText);
    setCanUndo(true);
    setCanRedo(false); // 输入会清除重做历史
  };

  const handleUndo = () => {
    const prevStateNode = history.current.undo();
    if (prevStateNode) {
      // 如果撤销到最开始，文本可能为空
      setText(history.current.current ? history.current.current.value : '');
      setCanUndo(history.current.current !== null);
      setCanRedo(true);
    }
  };

  const handleRedo = () => {
    const nextStateNode = history.current.redo();
    if (nextStateNode) {
      setText(nextStateNode.value);
      setCanUndo(true);
      setCanRedo(history.current.current.next !== null);
    }
  };

  return (
    <div>
      <div style={{ marginBottom: 10, display: 'flex', gap: 10 }}>
        <button onClick={handleUndo} disabled={!canUndo}>撤销</button>
        <button onClick={handleRedo} disabled={!canRedo}>重做</button>
      </div>
      <textarea 
        value={text} 
        onChange={handleChange} 
        rows={10} 
        cols={50} 
        placeholder="开始输入..."
      />
    </div>
  );
}`,
  '07-priority-queue': `import React, { useState, useEffect } from 'react';
import PriorityQueue from './07-priority-queue';

// 实际应用场景：后台任务调度器
// 优先级数字越大 = 越先执行
const taskQueue = new PriorityQueue((a, b) => a.priority > b.priority);

export default function TaskScheduler() {
  const [currentTask, setCurrentTask] = useState(null);

  const scheduleTask = (name, priority) => {
    taskQueue.enqueue({ name, priority });
    console.log(\`已调度：\${name} (优先级：\${priority})\`);
  };

  useEffect(() => {
    // 每 2 秒处理一个任务
    const interval = setInterval(() => {
      const nextTask = taskQueue.dequeue();
      if (nextTask) {
        setCurrentTask(nextTask.name);
      } else {
        setCurrentTask('空闲');
      }
    }, 2000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div>
      <h3>任务处理器</h3>
      <p>当前处理：<strong>{currentTask || '空闲'}</strong></p>
      
      <button onClick={() => scheduleTask('分析数据同步', 1)}>
        添加低优先级任务（分析）
      </button>
      <button onClick={() => scheduleTask('保存用户数据', 10)}>
        添加高优先级任务（保存数据）
      </button>
    </div>
  );
}`,
  '08-dictionary': `import React, { useState } from 'react';
import Dictionary from './08-dictionary';

// 实际应用场景：管理本地化翻译字典
const i18n = new Dictionary();
i18n.set('en-US', { greeting: 'Hello', farewell: 'Goodbye' });
i18n.set('zh-CN', { greeting: '你好', farewell: '再见' });
i18n.set('fr-FR', { greeting: 'Bonjour', farewell: 'Au revoir' });

export default function Translator() {
  const [lang, setLang] = useState('zh-CN');

  const currentDict = i18n.get(lang) || i18n.get('zh-CN');

  return (
    <div>
      <select value={lang} onChange={e => setLang(e.target.value)}>
        {i18n.keys().map(k => <option key={k} value={k}>{k}</option>)}
      </select>

      <div style={{ marginTop: 20 }}>
        <p>问候：{currentDict.greeting}</p>
        <p>告别：{currentDict.farewell}</p>
      </div>
    </div>
  );
}`,
  '09-circular-queue': `import React, { useState } from 'react';
import CircularQueue from './09-circular-queue';

// 实际应用场景：固定大小的最近活动日志
const activityLog = new CircularQueue(5); // 仅保留最后 5 条活动

export default function ActivityMonitor() {
  const [logs, setLogs] = useState([]);

  const addActivity = (action) => {
    const timestamp = new Date().toLocaleTimeString();
    const logEntry = \`[\${timestamp}] \${action}\`;
    
    // 如果队列已满，先让最旧的项出队
    if (activityLog.isFull()) {
      activityLog.dequeue();
    }
    activityLog.enqueue(logEntry);
    
    // 更新 React 状态（复制当前队列状态）
    setLogs([...activityLog.queue].filter(Boolean));
  };

  return (
    <div>
      <button onClick={() => addActivity('用户点击了按钮')}>记录点击</button>
      <button onClick={() => addActivity('页面已滚动')}>记录滚动</button>
      
      <h4>最近活动（最多 5 条）</h4>
      <ul>
        {logs.map((log, i) => (
          <li key={i}>{log}</li>
        ))}
      </ul>
    </div>
  );
}`,
  '10-fast-search': `import React, { useState, useMemo } from 'react';
import FastSearchTrie from './10-fast-search';

// 实际应用场景：高性能自动补全 / 预先输入
export default function Autocomplete() {
  const [query, setQuery] = useState('');
  
  // 使用大型数据集初始化 Trie
  const searchIndex = useMemo(() => {
    const trie = new FastSearchTrie();
    const dataset = [
      { id: 1, title: 'React 官方文档' },
      { id: 2, title: 'React Router 教程' },
      { id: 3, title: 'Redux 状态管理' },
      { id: 4, title: '响应式 Web 设计' },
      { id: 5, title: 'REST API 最佳实践' }
    ];
    
    dataset.forEach(item => {
      trie.insert(item.title, item);
    });
    return trie;
  }, []);

  // 快速的 O(K) 前缀搜索，其中 K 是查询长度
  const suggestions = query ? searchIndex.startsWith(query) : [];

  return (
    <div>
      <input 
        type="text" 
        value={query} 
        onChange={e => setQuery(e.target.value)} 
        placeholder="搜索文章（例如 'Rea'）..." 
      />
      
      {suggestions.length > 0 && (
        <ul style={{ border: '1px solid #ccc', padding: 10 }}>
          {suggestions.map((s, i) => (
            <li key={i}>{s.word}</li>
          ))}
        </ul>
      )}
    </div>
  );
}`,
  '11-merge-intervals': `import React, { useState } from 'react';
import { mergeIntervals } from './11-merge-intervals';

// 实际应用场景：计算日历的繁忙时间段
export default function CalendarAvailability() {
  const [meetings, setMeetings] = useState([
    [9, 10],   // 上午 9点 - 10点
    [10, 12],  // 上午 10点 - 12点 (与上一个重叠/相连)
    [14, 15],  // 下午 2点 - 3点
    [14, 16]   // 下午 2点 - 4点 (与上一个重叠)
  ]);

  // 合并重叠的会议以找到连续的繁忙时间块
  const busyBlocks = mergeIntervals([...meetings]);

  return (
    <div>
      <h3>原始会议</h3>
      <ul>
        {meetings.map((m, i) => <li key={i}>{m[0]}:00 - {m[1]}:00</li>)}
      </ul>

      <h3>连续繁忙时间块</h3>
      <ul>
        {busyBlocks.map((b, i) => (
          <li key={i} style={{ color: 'red' }}>
            繁忙时间：{b[0]}:00 至 {b[1]}:00
          </li>
        ))}
      </ul>
    </div>
  );
}`,
  '12-depth-traverse': `import React, { useState } from 'react';
import { depthFirstSearch } from './12-depth-traverse';

// 实际应用场景：查找模块的所有依赖项
const moduleDependencies = {
  'App.js': ['Header.js', 'Footer.js', 'utils.js'],
  'Header.js': ['Logo.js', 'Nav.js'],
  'Footer.js': ['Links.js'],
  'utils.js': [],
  'Logo.js': [],
  'Nav.js': ['utils.js'], // 循环/共享依赖
  'Links.js': []
};

export default function DependencyAnalyzer() {
  const [deps, setDeps] = useState([]);

  const analyzeDependencies = (entryPoint) => {
    const result = [];
    // DFS 将遍历整个依赖图，
    // 通过其内部的 'visited' Set 避免无限循环
    depthFirstSearch(moduleDependencies, entryPoint, (moduleName) => {
      result.push(moduleName);
    });
    setDeps(result);
  };

  return (
    <div>
      <button onClick={() => analyzeDependencies('App.js')}>
        分析 App.js 依赖
      </button>
      
      {deps.length > 0 && (
        <div>
          <h4>加载顺序 / 所需模块：</h4>
          <ol>
            {deps.map(dep => <li key={dep}>{dep}</li>)}
          </ol>
        </div>
      )}
    </div>
  );
}`
};

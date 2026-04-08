'use client';

import { useState } from 'react';
import CodeBlock from './CodeBlock';
import { Code2, Blocks } from 'lucide-react';

export default function CodeViewer({ sourceCode, usageCode }: { sourceCode: string, usageCode: string }) {
  const [activeTab, setActiveTab] = useState<'source' | 'usage'>('source');

  return (
    <div className="mt-8">
      <div className="flex gap-2 mb-4 border-b border-gray-800 pb-2">
        <button 
          onClick={() => setActiveTab('source')}
          className={`flex items-center gap-2 px-4 py-2 rounded-md transition-colors font-medium text-sm \${activeTab === 'source' ? 'bg-blue-600/20 text-blue-400' : 'text-gray-400 hover:text-gray-200 hover:bg-gray-900'}`}
        >
          <Code2 size={18} />
          数据结构源码实现
        </button>
        <button 
          onClick={() => setActiveTab('usage')}
          className={`flex items-center gap-2 px-4 py-2 rounded-md transition-colors font-medium text-sm \${activeTab === 'usage' ? 'bg-green-600/20 text-green-400' : 'text-gray-400 hover:text-gray-200 hover:bg-gray-900'}`}
        >
          <Blocks size={18} />
          实际应用场景示例
        </button>
      </div>
      
      <div className="relative">
        {activeTab === 'source' ? (
          <CodeBlock code={sourceCode} />
        ) : (
          <CodeBlock code={usageCode} />
        )}
      </div>
    </div>
  );
}

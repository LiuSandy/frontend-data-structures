import { templates } from '@/lib/data';
import { getTemplateContent } from '@/lib/getTemplate';
import { usageExamples } from '@/lib/usage-examples';
import InteractiveDemo from '@/components/InteractiveDemo';
import CodeViewer from '@/components/CodeViewer';
import { Code2, FileCode2 } from 'lucide-react';

export default async function Page(props: { searchParams: Promise<{ id?: string }> }) {
  const searchParams = await props.searchParams;
  const selectedId = searchParams.id || templates[0].id;
  const selectedTemplate = templates.find(t => t.id === selectedId) || templates[0];
  const codeContent = getTemplateContent(selectedTemplate.file);
  const usageContent = usageExamples[selectedId] || '// 未找到使用示例';

  return (
    <div className="min-h-screen bg-black text-gray-100 flex flex-col md:flex-row font-sans selection:bg-blue-500/30">
      {/* Sidebar */}
      <aside className="w-full md:w-80 bg-gray-950 border-r border-gray-800 flex flex-col h-screen sticky top-0">
        <div className="p-6 border-b border-gray-800">
          <div className="flex items-center gap-3 mb-2">
            <div className="p-2 bg-blue-600/20 text-blue-400 rounded-lg">
              <Code2 size={24} />
            </div>
            <h1 className="text-xl font-bold tracking-tight text-white">前端数据结构</h1>
          </div>
          <p className="text-sm text-gray-400">现代 Web 开发必会的 12 个核心模板。</p>
        </div>
        
        <div className="flex-1 overflow-y-auto p-4 space-y-1">
          {templates.map((template, index) => {
            const isActive = template.id === selectedId;
            return (
              <a
                key={template.id}
                href={`/?id=${template.id}`}
                className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-200 ${
                  isActive 
                    ? 'bg-blue-600/10 text-blue-400 border border-blue-500/20 shadow-sm' 
                    : 'text-gray-400 hover:bg-gray-900 hover:text-gray-200 border border-transparent'
                }`}
              >
                <span className={`text-xs font-mono w-6 text-center ${isActive ? 'text-blue-500' : 'text-gray-600'}`}>
                  {String(index + 1).padStart(2, '0')}
                </span>
                <span className="font-medium text-sm">{template.name}</span>
              </a>
            );
          })}
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto h-screen">
        <div className="max-w-5xl mx-auto p-8 lg:p-12">
          {/* Header */}
          <header className="mb-10">
            <div className="flex items-center gap-3 text-blue-400 mb-4">
              <FileCode2 size={20} />
              <span className="font-mono text-sm">{selectedTemplate.file}</span>
            </div>
            <h2 className="text-4xl font-bold text-white mb-4 tracking-tight">{selectedTemplate.name}</h2>
            <p className="text-lg text-gray-400 leading-relaxed max-w-3xl mb-8">
              {selectedTemplate.desc}
            </p>

            {/* Documentation Section */}
            <div className="bg-gray-900/50 border border-gray-800 rounded-xl p-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                <div>
                  <h3 className="text-sm font-semibold text-gray-400 uppercase tracking-wider mb-2">底层数据结构</h3>
                  <p className="text-blue-300 font-medium">{selectedTemplate.docs.structure}</p>
                </div>
                <div>
                  <h3 className="text-sm font-semibold text-gray-400 uppercase tracking-wider mb-2">复杂度分析</h3>
                  <p className="text-purple-300 font-medium">{selectedTemplate.docs.complexity}</p>
                </div>
              </div>
              <div>
                <h3 className="text-sm font-semibold text-gray-400 uppercase tracking-wider mb-3">核心特点与应用场景</h3>
                <ul className="space-y-2">
                  {selectedTemplate.docs.features.map((feature, idx) => (
                    <li key={idx} className="flex items-start gap-3 text-gray-300">
                      <span className="text-blue-500 mt-1">•</span>
                      <span className="leading-relaxed">{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </header>

          {/* Interactive Demo */}
          <section className="mb-12">
            <InteractiveDemo id={selectedId} />
          </section>

          {/* Source Code Viewer (Tabs) */}
          <section>
            <CodeViewer sourceCode={codeContent} usageCode={usageContent} />
          </section>
        </div>
      </main>
    </div>
  );
}


import React, { useState } from 'react';
import { generateSalesScript } from '../services/geminiService';
import ReactMarkdown from 'react-markdown';

interface Props { context: string; }

const StrategyLab: React.FC<Props> = ({ context }) => {
  const [topic, setTopic] = useState('分红险的长期价值');
  const [need, setNeed] = useState('');
  const [loading, setLoading] = useState(false);
  const [script, setScript] = useState('');

  const handleGenerate = async () => {
    if (!need) return alert('请输入具体的代理人需求');
    setLoading(true);
    const res = await generateSalesScript(topic, need, context);
    setScript(res);
    setLoading(false);
  };

  return (
    <div className="main-card overflow-hidden">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
        <div className="space-y-8">
          <div className="p-6 bg-slate-50 border border-slate-100 rounded-[2rem] flex items-center space-x-5 transition-all hover:shadow-inner">
            <div className="w-12 h-12 bg-indigo-600 rounded-2xl flex items-center justify-center text-white shrink-0 shadow-lg shadow-indigo-100">
              <i className="fas fa-brain text-lg"></i>
            </div>
            <p className="text-[13px] text-slate-600 font-bold leading-relaxed">四川私有大脑已激活：AI 将结合公司产品优势生成话术</p>
          </div>

          <div>
            <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-3 ml-2">主题选择</label>
            <select 
              value={topic}
              onChange={(e) => setTopic(e.target.value)}
              className="w-full p-5 bg-slate-50 border border-slate-100 rounded-2xl outline-none focus:ring-4 focus:ring-indigo-500/5 transition-all font-bold text-slate-700 appearance-none"
            >
              <option>分红险的长期价值</option>
              <option>复星康养生态优势</option>
              <option>合资险企全球配置实力</option>
            </select>
          </div>

          <div>
            <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-3 ml-2">详细需求</label>
            <textarea 
              value={need}
              onChange={(e) => setNeed(e.target.value)}
              placeholder="例如：针对高净值客户，强调我们保德信的美资背景..."
              className="w-full h-52 p-6 bg-slate-50 border border-slate-100 rounded-[2rem] focus:ring-4 focus:ring-indigo-500/5 transition-all outline-none resize-none text-sm font-medium leading-relaxed"
            />
          </div>

          <button 
            onClick={handleGenerate}
            disabled={loading}
            className={`w-full py-6 rounded-[2rem] font-black text-white shadow-2xl transition-all ${
              loading ? 'bg-slate-200 cursor-not-allowed' : 'bg-slate-900 hover:bg-black hover:-translate-y-1 active:scale-95'
            }`}
          >
            {loading ? (
              <span className="flex items-center justify-center italic">
                <i className="fas fa-circle-notch animate-spin mr-3"></i> 正在构思生成...
              </span>
            ) : "生成定制销售方案"}
          </button>
        </div>

        <div className="bg-slate-50/50 rounded-[2.5rem] p-10 relative min-h-[500px] border border-slate-100 flex flex-col">
          <div className="absolute top-10 right-10 opacity-5">
            <i className="fas fa-file-invoice-dollar text-[150px] text-slate-900"></i>
          </div>
          
          <div className="relative z-10 flex-1">
            {script ? (
              <div className="prose prose-slate prose-sm max-w-none animate-in fade-in duration-700">
                <ReactMarkdown>{script}</ReactMarkdown>
              </div>
            ) : (
              <div className="flex flex-col items-center justify-center h-full text-slate-300 space-y-4">
                <p className="font-bold text-sm tracking-tight">方案将在此生成</p>
              </div>
            )}
          </div>

          {script && (
            <button 
              onClick={() => { navigator.clipboard.writeText(script); alert('复制成功'); }}
              className="mt-6 bg-white text-slate-900 px-8 py-4 rounded-2xl text-[10px] font-black hover:bg-slate-50 transition-all shadow-sm border border-slate-100 self-end flex items-center"
            >
              <i className="fas fa-copy mr-2"></i> 复制方案
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default StrategyLab;

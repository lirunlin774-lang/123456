
import React, { useState, useEffect } from 'react';
import { generateMemeCopy, fetchRealtimeTrends } from '../services/geminiService';
import ReactMarkdown from 'react-markdown';

interface Props { context: string; }

const MemeMarketing: React.FC<Props> = ({ context }) => {
  const [trend, setTrend] = useState('');
  const [highlight, setHighlight] = useState('');
  const [loading, setLoading] = useState(false);
  const [fetching, setFetching] = useState(false);
  const [result, setResult] = useState('');
  const [categories, setCategories] = useState<any[]>([]);

  const month = new Date().getMonth() + 1;
  const year = new Date().getFullYear();
  const monthTag = `${year}年${month}月`;

  const defaultCats = [
    {
      name: `🔥 ${monthTag} 抖音实时洗脑梗`,
      items: ["我鸟都不鸟你", "阿米噶帝朵米喵喵", "i'm back", "不讲不讲", "这种感觉谁懂啊", "精神退休"]
    },
    {
      name: "✨ 洗脑配音/变装金句",
      items: ["这一份City的浪漫", "轻舟已过万重山", "我嘞个豆", "遥遥领先的确定性"]
    }
  ];

  useEffect(() => {
    updateTrends();
  }, []);

  const updateTrends = async () => {
    setFetching(true);
    const data = await fetchRealtimeTrends();
    setCategories(data?.categories || defaultCats);
    setFetching(false);
  };

  const handleGenerate = async () => {
    if (!trend || !highlight) return alert('请选择热梗和输入亮点');
    setLoading(true);
    setResult(await generateMemeCopy(trend, highlight, 'social', context));
    setLoading(false);
  };

  return (
    <div className="space-y-6 max-w-6xl mx-auto">
      <div className="bg-gradient-to-br from-slate-900 to-indigo-950 p-10 rounded-[3rem] text-white flex flex-col md:flex-row justify-between items-center shadow-2xl relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-500/10 rounded-full blur-3xl -mr-20 -mt-20"></div>
        <div className="relative z-10">
          <h3 className="text-3xl font-black tracking-tight">实时热梗雷达</h3>
          <p className="text-slate-400 mt-2 font-medium flex items-center">
            <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse mr-2"></span>
            自动感知 {monthTag} 全网爆梗
          </p>
        </div>
        <button 
          onClick={updateTrends} 
          disabled={fetching} 
          className="mt-4 md:mt-0 bg-white/10 backdrop-blur-md border border-white/20 px-6 py-3 rounded-2xl text-xs font-bold hover:bg-white/20 transition-all active:scale-95 disabled:opacity-50"
        >
          <i className={`fas fa-sync-alt mr-2 ${fetching ? 'animate-spin' : ''}`}></i>
          {fetching ? '正在同步趋势...' : '刷新当月实时梗'}
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-5 space-y-6">
          <div className="bg-white p-8 rounded-[2.5rem] border border-slate-100 shadow-sm flex flex-col h-[500px]">
            <div className="flex items-center justify-between mb-6">
              <label className="text-[11px] font-black text-slate-400 uppercase tracking-widest">1. 爆梗库 (50+ 实时同步)</label>
              <span className="bg-indigo-50 text-indigo-600 text-[10px] px-2 py-0.5 rounded-full font-bold">HOT</span>
            </div>
            <div className="flex-1 overflow-y-auto space-y-8 pr-2 custom-scrollbar">
              {(categories.length > 0 ? categories : defaultCats).map((cat, idx) => (
                <div key={idx}>
                  <p className="text-xs font-black text-slate-800 mb-3 flex items-center">
                    <i className="fas fa-hashtag mr-2 text-indigo-500"></i>
                    {cat.name}
                  </p>
                  <div className="flex flex-wrap gap-2.5">
                    {cat.items.map((t: string) => (
                      <button 
                        key={t} 
                        onClick={() => setTrend(t)}
                        className={`px-4 py-2.5 rounded-2xl text-xs font-bold transition-all border shadow-sm ${trend === t ? 'bg-indigo-600 text-white border-indigo-600 ring-4 ring-indigo-100 scale-105' : 'bg-slate-50 text-slate-600 border-slate-100 hover:bg-white hover:border-indigo-200'}`}
                      >
                        {t}
                      </button>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white p-8 rounded-[2.5rem] border border-slate-100 shadow-sm">
            <label className="text-[11px] font-black text-slate-400 uppercase tracking-widest mb-4 block">2. 产品核心亮点</label>
            <textarea 
              value={highlight}
              onChange={e => setHighlight(e.target.value)}
              placeholder="如：复星保德信星福家、3%复利、康养管家服务..."
              className="w-full h-28 p-5 bg-slate-50 rounded-3xl text-sm font-medium border-2 border-transparent focus:border-indigo-500 focus:bg-white transition-all resize-none outline-none shadow-inner"
            />
          </div>

          <button 
            onClick={handleGenerate} 
            disabled={loading || !trend} 
            className="w-full py-6 bg-indigo-600 text-white rounded-[2rem] font-black text-lg shadow-xl hover:bg-indigo-700 hover:-translate-y-1 active:translate-y-0 transition-all disabled:grayscale disabled:opacity-50"
          >
            {loading ? (
              <span className="flex items-center justify-center">
                <i className="fas fa-circle-notch animate-spin mr-3"></i> AI 创意工场构思中...
              </span>
            ) : "一键生成朋友圈爆款文案"}
          </button>
        </div>

        <div className="lg:col-span-7">
          <div className="bg-white rounded-[3rem] p-10 border border-slate-100 shadow-sm min-h-[600px] flex flex-col relative overflow-hidden group">
            <div className="absolute top-10 left-10 text-slate-50 opacity-50 pointer-events-none group-hover:scale-110 transition-transform duration-700">
              <i className="fas fa-quote-left text-[120px]"></i>
            </div>
            
            <div className="relative z-10 h-full flex flex-col">
              {result ? (
                <div className="animate-in fade-in slide-in-from-bottom-5 duration-500">
                  <div className="flex items-center space-x-3 mb-8">
                    <div className="w-1.5 h-6 bg-indigo-600 rounded-full"></div>
                    <span className="text-xs font-black text-slate-400 uppercase tracking-widest">朋友圈营销脚本</span>
                  </div>
                  <div className="prose prose-slate prose-lg max-w-none bg-slate-50/50 p-8 rounded-[2.5rem] border border-slate-100">
                    <ReactMarkdown>{result}</ReactMarkdown>
                  </div>
                  <div className="mt-10 flex items-center justify-between">
                    <div className="flex items-center space-x-2 text-slate-400 text-xs font-bold">
                      <i className="fas fa-info-circle"></i>
                      <span>建议配图：生活化场景 + 产品单页</span>
                    </div>
                    <button 
                      onClick={() => {
                        navigator.clipboard.writeText(result);
                        alert('文案已复制到剪贴板！');
                      }} 
                      className="bg-slate-900 text-white px-8 py-3 rounded-2xl text-xs font-bold hover:bg-black transition-all shadow-lg flex items-center"
                    >
                      <i className="fas fa-copy mr-2"></i> 复制全文
                    </button>
                  </div>
                </div>
              ) : (
                <div className="flex flex-col items-center justify-center h-full text-slate-300 space-y-6">
                  <div className="w-24 h-24 bg-slate-50 rounded-full flex items-center justify-center border-4 border-white shadow-inner animate-float">
                    <i className="fas fa-wand-magic-sparkles text-4xl opacity-20 text-indigo-500"></i>
                  </div>
                  <div className="text-center">
                    <p className="font-black text-xl text-slate-400 tracking-tight">等待灵感爆发</p>
                    <p className="text-sm mt-2 text-slate-300 max-w-xs mx-auto leading-relaxed font-medium">挑选一个抖音洗脑梗，输入你的产品卖点，剩下的交给 AI</p>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MemeMarketing;

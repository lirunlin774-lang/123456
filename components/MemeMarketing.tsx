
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

  // 默认库：直接包含您提到的最新抖音梗，确保用户第一眼就能看到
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
    <div className="space-y-6">
      <div className="bg-slate-900 p-8 rounded-[2.5rem] text-white flex justify-between items-center">
        <div>
          <h3 className="text-xl font-black">实时热梗雷达</h3>
          <p className="text-xs text-slate-400 mt-1">自动更新 {monthTag} 抖音洗脑爆梗</p>
        </div>
        <button onClick={updateTrends} disabled={fetching} className="bg-white/10 px-4 py-2 rounded-xl text-[10px] font-bold hover:bg-white/20 transition-all">
          <i className={`fas fa-sync-alt mr-2 ${fetching ? 'animate-spin' : ''}`}></i>
          刷新当月实时梗
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-6">
          <div className="bg-white p-6 rounded-[2rem] border border-slate-100 shadow-sm h-[400px] flex flex-col">
            <label className="text-[10px] font-black text-slate-400 uppercase mb-4 tracking-widest">1. 挑选灵感 (50+ 实时同步)</label>
            <div className="flex-1 overflow-y-auto space-y-6 pr-2 custom-scrollbar">
              {(categories.length > 0 ? categories : defaultCats).map((cat, idx) => (
                <div key={idx}>
                  <p className="text-[10px] font-bold text-indigo-500 mb-2">{cat.name}</p>
                  <div className="flex flex-wrap gap-2">
                    {cat.items.map((t: string) => (
                      <button 
                        key={t} 
                        onClick={() => setTrend(t)}
                        className={`px-3 py-1.5 rounded-xl text-[10px] font-bold transition-all border ${trend === t ? 'bg-indigo-600 text-white border-indigo-600' : 'bg-slate-50 text-slate-600 border-slate-100 hover:bg-indigo-50'}`}
                      >
                        {t}
                      </button>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white p-6 rounded-[2rem] border border-slate-100 shadow-sm">
            <label className="text-[10px] font-black text-slate-400 uppercase mb-4 tracking-widest">2. 卖点亮点</label>
            <textarea 
              value={highlight}
              onChange={e => setHighlight(e.target.value)}
              placeholder="如：星福家分红稳定性、复利奇迹..."
              className="w-full h-24 p-4 bg-slate-50 rounded-2xl text-sm border-none focus:ring-2 focus:ring-indigo-500 transition-all resize-none"
            />
            <div className="flex flex-wrap gap-2 mt-3">
              {["分红实现率高", "复星康养生态", "流动性高"].map(h => (
                <button key={h} onClick={() => setHighlight(h)} className="px-2 py-1 bg-slate-100 text-[9px] font-bold rounded-lg text-slate-500">{h}</button>
              ))}
            </div>
          </div>

          <button onClick={handleGenerate} disabled={loading || !trend} className="w-full py-5 bg-indigo-600 text-white rounded-[2rem] font-black shadow-xl hover:bg-indigo-700 transition-all">
            {loading ? "AI 创作中..." : "一键生成朋友圈爆款文案"}
          </button>
        </div>

        <div className="bg-white rounded-[2.5rem] p-8 border border-slate-100 min-h-[500px] flex flex-col relative overflow-hidden">
          {result ? (
            <div className="prose prose-sm max-w-none">
              <div className="flex items-center space-x-2 mb-4">
                <div className="w-1 h-4 bg-indigo-600 rounded-full"></div>
                <span className="text-[10px] font-black text-slate-400">文案预览</span>
              </div>
              <ReactMarkdown>{result}</ReactMarkdown>
            </div>
          ) : (
            <div className="flex flex-grow flex-col items-center justify-center text-slate-300">
              <i className="fas fa-magic text-4xl opacity-10 mb-4"></i>
              <p className="text-xs font-bold">请从左侧选择一个“洗脑梗”</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default MemeMarketing;


import React, { useState, useEffect } from 'react';
import { fetchFinancialNews, fetchRegulatoryUpdates } from '../services/geminiService';
import ReactMarkdown from 'react-markdown';

interface Props { context: string; }

const Dashboard: React.FC<Props> = ({ context }) => {
  const [loading, setLoading] = useState(true);
  const [fin, setFin] = useState("");
  const [reg, setReg] = useState("");

  useEffect(() => {
    load();
  }, []);

  const load = async () => {
    setLoading(true);
    const [f, r] = await Promise.all([
      fetchFinancialNews("四川"),
      fetchRegulatoryUpdates()
    ]);
    setFin(f.text);
    setReg(r.text);
    setLoading(false);
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-end">
        <button onClick={load} className="text-[10px] font-black text-indigo-600 flex items-center">
          <i className="fas fa-sync-alt mr-1"></i> 极速刷新
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white p-8 rounded-[2.5rem] border border-slate-100 shadow-sm">
          <div className="flex items-center space-x-2 mb-4">
            <i className="fas fa-bolt text-indigo-600"></i>
            <h4 className="font-black text-sm text-slate-800 tracking-tight">核心新闻</h4>
          </div>
          {loading ? <div className="h-12 bg-slate-50 animate-pulse rounded-2xl" /> : <p className="text-xs text-slate-600 leading-relaxed">{fin}</p>}
        </div>

        <div className="bg-slate-50 p-8 rounded-[2.5rem] border border-slate-200/50">
          <div className="flex items-center space-x-2 mb-4">
            <i className="fas fa-gavel text-slate-800"></i>
            <h4 className="font-black text-sm text-slate-800 tracking-tight">监管风向</h4>
          </div>
          {loading ? <div className="h-12 bg-white animate-pulse rounded-2xl" /> : <p className="text-xs text-slate-600 leading-relaxed">{reg}</p>}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;

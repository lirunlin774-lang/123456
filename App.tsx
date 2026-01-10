
import React, { useState, useEffect } from 'react';
import { AppTab, KnowledgeEntry } from './types';
import Sidebar from './components/Sidebar';
import Dashboard from './components/Dashboard';
import StrategyLab from './components/StrategyLab';
import ObjectionMaster from './components/ObjectionMaster';
import KnowledgeBase from './components/KnowledgeBase';
import KnowledgeManager from './components/KnowledgeManager';
import MemeMarketing from './components/MemeMarketing';
import ComedyLab from './components/ComedyLab';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<AppTab>(AppTab.DASHBOARD);
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [knowledge, setKnowledge] = useState<KnowledgeEntry[]>([]);

  useEffect(() => {
    const saved = localStorage.getItem('company_knowledge');
    if (saved) setKnowledge(JSON.parse(saved));
  }, []);

  const activeContext = knowledge
    .filter(k => k.isActive)
    .map(k => `[${k.title}]: ${k.content}`)
    .join('\n\n');

  return (
    <div className="flex h-screen bg-[#f8fafc] text-slate-900 overflow-hidden font-sans">
      <Sidebar 
        activeTab={activeTab} 
        setActiveTab={setActiveTab} 
        isOpen={isSidebarOpen} 
        toggle={() => setIsSidebarOpen(!isSidebarOpen)} 
      />

      <main className="flex-1 overflow-y-auto p-4 md:p-10 transition-all duration-500 custom-scrollbar">
        <div className="max-w-6xl mx-auto h-full">
          <header className="mb-8 flex items-end justify-between px-2">
            <div>
              <p className="text-indigo-600 font-black text-[10px] uppercase tracking-[0.3em] mb-1">Fosun Pramerica Life</p>
              <h1 className="text-4xl font-black text-slate-900 tracking-tighter">
                {activeTab === AppTab.DASHBOARD && "今日视点"}
                {activeTab === AppTab.STRATEGY && "销售实验室"}
                {activeTab === AppTab.COMEDY && "脱口秀剧场"}
                {activeTab === AppTab.MEME && "热梗实验站"}
                {activeTab === AppTab.OBJECTION && "异议应答"}
                {activeTab === AppTab.THEORY && "理论智库"}
                {activeTab === AppTab.CONTEXT && "知识大脑"}
              </h1>
            </div>
            <div className="hidden md:block bg-white/80 backdrop-blur px-4 py-2 rounded-2xl border border-slate-100 shadow-sm">
              <p className="text-slate-400 text-[10px] font-bold flex items-center">
                <i className="fas fa-location-dot mr-2 text-indigo-500"></i> 四川分公司 · 高速版
              </p>
            </div>
          </header>

          <div className="animate-in fade-in slide-in-from-bottom-4 duration-1000">
            {activeTab === AppTab.DASHBOARD && <Dashboard context={activeContext} />}
            {activeTab === AppTab.STRATEGY && <StrategyLab context={activeContext} />}
            {activeTab === AppTab.COMEDY && <ComedyLab context={activeContext} />}
            {activeTab === AppTab.MEME && <MemeMarketing context={activeContext} />}
            {activeTab === AppTab.OBJECTION && <ObjectionMaster context={activeContext} />}
            {activeTab === AppTab.THEORY && <KnowledgeBase />}
            {activeTab === AppTab.CONTEXT && <KnowledgeManager knowledge={knowledge} setKnowledge={setKnowledge} />}
          </div>
        </div>
      </main>
    </div>
  );
};

export default App;

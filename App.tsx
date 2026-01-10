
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
    <div className="flex h-screen bg-slate-50 overflow-hidden text-slate-900">
      <Sidebar 
        activeTab={activeTab} 
        setActiveTab={setActiveTab} 
        isOpen={isSidebarOpen} 
        toggle={() => setIsSidebarOpen(!isSidebarOpen)} 
      />

      <main className="flex-1 overflow-y-auto p-4 md:p-8 transition-all duration-300">
        <div className="max-w-5xl mx-auto">
          <header className="mb-8">
            <h1 className="text-2xl font-bold text-slate-800">
              {activeTab === AppTab.DASHBOARD && "今日极简视点"}
              {activeTab === AppTab.STRATEGY && "销售实验室"}
              {activeTab === AppTab.COMEDY && "脱口秀剧场"}
              {activeTab === AppTab.MEME && "实时热梗实验站"}
              {activeTab === AppTab.OBJECTION && "异议应答器"}
              {activeTab === AppTab.THEORY && "理论名人库"}
              {activeTab === AppTab.CONTEXT && "知识中心"}
            </h1>
            <p className="text-slate-500 mt-1 text-sm">复星保德信四川分公司 · 高速版助手</p>
          </header>

          <section className="animate-in fade-in slide-in-from-bottom-2 duration-300 pb-20">
            {activeTab === AppTab.DASHBOARD && <Dashboard context={activeContext} />}
            {activeTab === AppTab.STRATEGY && <StrategyLab context={activeContext} />}
            {activeTab === AppTab.COMEDY && <ComedyLab context={activeContext} />}
            {activeTab === AppTab.MEME && <MemeMarketing context={activeContext} />}
            {activeTab === AppTab.OBJECTION && <ObjectionMaster context={activeContext} />}
            {activeTab === AppTab.THEORY && <KnowledgeBase />}
            {activeTab === AppTab.CONTEXT && <KnowledgeManager knowledge={knowledge} setKnowledge={setKnowledge} />}
          </section>
        </div>
      </main>
    </div>
  );
};

export default App;

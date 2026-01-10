
import React from 'react';
import { AppTab } from '../types';

interface SidebarProps {
  activeTab: AppTab;
  setActiveTab: (tab: AppTab) => void;
  isOpen: boolean;
  toggle: () => void;
}

const Sidebar: React.FC<SidebarProps> = ({ activeTab, setActiveTab, isOpen, toggle }) => {
  const menuItems = [
    { id: AppTab.DASHBOARD, label: '每日视点', icon: 'fa-bolt' },
    { id: AppTab.MEME, label: '热梗实验站', icon: 'fa-fire-flame-curved' },
    { id: AppTab.STRATEGY, label: '销售逻辑', icon: 'fa-lightbulb' },
    { id: AppTab.COMEDY, label: '脱口秀剧场', icon: 'fa-microphone-lines' },
    { id: AppTab.OBJECTION, label: '异议应答', icon: 'fa-shield-halved' },
    { id: AppTab.THEORY, label: '理论库', icon: 'fa-book-open' },
    { id: AppTab.CONTEXT, label: '知识大脑', icon: 'fa-brain' },
  ];

  return (
    <div className={`${isOpen ? 'w-72' : 'w-24'} floating-sidebar z-50`}>
      <div className="p-8 flex items-center justify-between">
        <div className={`flex items-center space-x-3 ${!isOpen && 'hidden'}`}>
          <div className="w-10 h-10 bg-indigo-600 rounded-2xl flex items-center justify-center text-white shadow-lg shadow-indigo-600/20">
            <i className="fas fa-bolt"></i>
          </div>
          <span className="font-black text-white text-xl tracking-tighter">AI 助手</span>
        </div>
        <button onClick={toggle} className="w-10 h-10 flex items-center justify-center hover:bg-white/10 rounded-2xl text-slate-500 transition-colors">
          <i className={`fas ${isOpen ? 'fa-chevron-left' : 'fa-bars'}`}></i>
        </button>
      </div>

      <nav className="flex-1 px-4 space-y-2 mt-6 overflow-y-auto custom-scrollbar">
        {menuItems.map((item) => (
          <button
            key={item.id}
            onClick={() => setActiveTab(item.id)}
            className={`w-full flex items-center space-x-4 px-5 py-4 rounded-2xl transition-all duration-300 ${
              activeTab === item.id 
                ? 'bg-indigo-600 text-white shadow-xl shadow-indigo-600/10' 
                : 'text-slate-500 hover:text-slate-200 hover:bg-white/5'
            }`}
          >
            <i className={`fas ${item.icon} text-lg w-6 text-center`}></i>
            <span className={`text-sm font-bold tracking-tight ${!isOpen && 'hidden'}`}>{item.label}</span>
          </button>
        ))}
      </nav>

      <div className="p-8 border-t border-white/5 bg-black/20">
        <div className={`flex items-center space-x-4 ${!isOpen && 'hidden'}`}>
          <div className="w-10 h-10 rounded-2xl bg-slate-800 flex items-center justify-center border border-white/10 shadow-inner">
            <i className="fas fa-user-tie text-slate-400"></i>
          </div>
          <div className="overflow-hidden">
            <p className="text-[11px] font-black text-white tracking-tight">四川渠道经理</p>
            <p className="text-[9px] text-slate-500 font-bold uppercase mt-0.5 tracking-widest truncate">FOSUN Pramerica</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Sidebar;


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
    <div className={`${isOpen ? 'w-60' : 'w-20'} h-full bg-white border-r border-slate-200 transition-all duration-300 flex flex-col shadow-sm z-50`}>
      <div className="p-6 flex items-center justify-between">
        <div className={`flex items-center space-x-2 ${!isOpen && 'hidden'}`}>
          <div className="w-8 h-8 bg-slate-900 rounded-lg flex items-center justify-center text-white shadow-lg">
            <i className="fas fa-bolt text-xs"></i>
          </div>
          <span className="font-black text-slate-800 text-sm tracking-tight">AI 拓客助手</span>
        </div>
        <button onClick={toggle} className="p-2 hover:bg-slate-100 rounded-lg text-slate-400">
          <i className={`fas ${isOpen ? 'fa-chevron-left' : 'fa-bars'}`}></i>
        </button>
      </div>

      <nav className="flex-1 px-3 space-y-1 mt-4 overflow-y-auto custom-scrollbar">
        {menuItems.map((item) => (
          <button
            key={item.id}
            onClick={() => setActiveTab(item.id)}
            className={`w-full flex items-center space-x-3 px-4 py-3 rounded-xl transition-all ${
              activeTab === item.id 
                ? 'bg-slate-900 text-white shadow-lg' 
                : 'text-slate-500 hover:bg-slate-50'
            }`}
          >
            <i className={`fas ${item.icon} w-5 text-center text-sm`}></i>
            <span className={`text-xs font-bold ${!isOpen && 'hidden'}`}>{item.label}</span>
          </button>
        ))}
      </nav>

      <div className="p-6 border-t border-slate-50">
        <div className={`flex items-center space-x-3 ${!isOpen && 'hidden'}`}>
          <div className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center border border-slate-200">
            <i className="fas fa-user text-xs text-slate-400"></i>
          </div>
          <div className="overflow-hidden">
            <p className="text-[10px] font-black text-slate-800">四川经理</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Sidebar;

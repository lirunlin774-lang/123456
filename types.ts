
export interface KnowledgeEntry {
  id: string;
  title: string;
  content: string; 
  isActive: boolean;
  type: 'product' | 'policy' | 'ecosystem' | 'file' | 'other';
  fileName?: string;
  fileType?: string;
  fileSize?: number;
  uploadDate: string;
}

export enum AppTab {
  DASHBOARD = 'dashboard',
  STRATEGY = 'strategy',
  OBJECTION = 'objection',
  THEORY = 'theory',
  CONTEXT = 'context',
  MEME = 'meme',
  COMEDY = 'comedy'
}

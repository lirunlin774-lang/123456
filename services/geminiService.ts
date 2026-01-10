
import { GoogleGenAI, Type } from "@google/genai";

// 获取实时热梗：强力锁定“抖音洗脑”风格，确保每月自动感知的时效性
export const fetchRealtimeTrends = async () => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  const date = new Date();
  const monthStr = `${date.getFullYear()}年${date.getMonth() + 1}月`;
  
  const prompt = `你是社交媒体潮流专家。现在是${monthStr}。
  请立即检索并列出抖音、小红书上【本月】最火的50个洗脑梗、发疯文学、神曲配音。
  必须包含类似于“我鸟都不鸟你”、“阿米噶帝朵米喵喵”、“i'm back”、“不讲不讲”这种风格的最新内容。
  
  按 JSON 格式返回：
  {
    "categories": [
      { "name": "🔥 ${monthStr} 抖音洗脑神梗", "items": ["我鸟都不鸟你", "阿米噶帝...", "不讲不讲", "i'm back", ...] },
      { "name": "💡 职场态度/发疯文学", "items": [...] }
    ]
  }`;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
      config: { tools: [{ googleSearch: {} }], responseMimeType: "application/json" },
    });
    return JSON.parse(response.text || "{}");
  } catch (error) {
    return null;
  }
};

// 1. 金融资讯：极速精简版，只取最核心1条
export const fetchFinancialNews = async (location: string) => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  const prompt = `搜索今日对分红险最有利的一条金融新闻，用一句话总结亮点。区域：${location}`;
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
      config: { tools: [{ googleSearch: {} }] },
    });
    return { 
      text: response.text || "", 
      chunks: response.candidates?.[0]?.groundingMetadata?.groundingChunks || [] 
    };
  } catch (error) {
    return { text: "今日资讯获取中...", chunks: [] };
  }
};

// 2. 监管政策：一句话摘要
export const fetchRegulatoryUpdates = async () => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  const prompt = `一句话总结NFRA最近关于保险利率或分红险的最新风向。`;
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
      config: { tools: [{ googleSearch: {} }] },
    });
    return { 
      text: response.text || "", 
      chunks: response.candidates?.[0]?.groundingMetadata?.groundingChunks || [] 
    };
  } catch (error) {
    return { text: "政策动态平稳。", chunks: [] };
  }
};

export const generateSalesScript = async (topic: string, need: string, ctx: string) => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  const response = await ai.models.generateContent({ model: "gemini-3-flash-preview", contents: `生成50字话术: ${topic}, 需求: ${need}. 背景: ${ctx}` });
  return response.text;
};

export const solveObjection = async (obj: string, ctx: string) => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  const response = await ai.models.generateContent({ model: "gemini-3-flash-preview", contents: `一句话反驳异议: ${obj}. 背景: ${ctx}` });
  return response.text;
};

export const generateMemeCopy = async (t: string, h: string, s: string, ctx: string) => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  const response = await ai.models.generateContent({ model: "gemini-3-flash-preview", contents: `用热梗'${t}'结合卖点'${h}'，写一条极简抖音风格朋友圈文案。` });
  return response.text;
};

export const generateComedyScript = async (h: string, c: string, ctx: string) => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  const response = await ai.models.generateContent({ model: "gemini-3-flash-preview", contents: `用${c}的风格写一段关于${h}的脱口秀段子，100字。` });
  return response.text;
};

/**
 * 获取市场基准数据，用于利率对标图表
 * Fixes Error in file components/BenchmarkLab.tsx on line 3
 */
export const fetchMarketBenchmarkData = async (selectedBanks: string[]) => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  const prompt = `搜索并整理以下机构最近12个月的3年期定存利率趋势数据，以及10年期国债收益率和货币基金平均收益率。
  机构列表：${selectedBanks.join(', ')}
  
  请严格按以下 JSON 数组格式返回（包含最近6个月的数据点）：
  [
    {
      "date": "24/01",
      "bond": 2.5,
      "mFund": 1.8,
      "rate3y_银行名1": 2.6,
      "rate3y_银行名2": 2.4
    }
  ]
  注意：rate3y_ 后面跟的是机构的完整中文名称（如 rate3y_工商银行）。数值为纯数字，代表百分比。`;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
      config: { 
        tools: [{ googleSearch: {} }], 
        responseMimeType: "application/json"
      },
    });
    return JSON.parse(response.text || "[]");
  } catch (error) {
    return [];
  }
};

/**
 * 获取特定保险公司的深度评价和财务数据
 * Fixes Error in file components/CompanyEvaluation.tsx on line 3
 */
export const fetchCompanyEvaluation = async (companyName: string) => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  const prompt = `深度评估保险公司：${companyName}。请综合检索其最新年报、季度偿付能力报告及权威评级。
  
  必须返回以下 JSON 格式：
  {
    "shareholders": [{"name": "主要股东名", "ratio": "持股比例%", "desc": "简短背景"}],
    "ratings": [{"org": "中诚信/标普等", "level": "AAA/AA+等", "trend": "稳定/正面"}],
    "financialYield": {"y1": 4.5, "y3": 4.8, "y5": 5.0, "y10": 5.2},
    "comprehensiveYield": {"y1": 4.2, "y3": 4.6, "y10": 5.0},
    "solvency": {"core": 150, "comprehensive": 200, "date": "2024Q3"},
    "dividendRealization": {"average": 105},
    "style": {
      "description": "一句话总结投资风格",
      "radar": {"收益率": 85, "稳定性": 90, "合规性": 95, "服务": 80}
    }
  }`;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
      config: { 
        tools: [{ googleSearch: {} }], 
        responseMimeType: "application/json"
      },
    });
    return JSON.parse(response.text || "{}");
  } catch (error) {
    return null;
  }
};

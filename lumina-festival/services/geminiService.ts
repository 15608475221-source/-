/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/

import { GoogleGenAI, Chat, GenerateContentResponse } from "@google/genai";

const API_KEY = process.env.API_KEY || '';

let chatSession: Chat | null = null;

export const initializeChat = (): Chat => {
  if (chatSession) return chatSession;

  const ai = new GoogleGenAI({ apiKey: API_KEY });
  
  chatSession = ai.chats.create({
    model: 'gemini-2.5-flash',
    config: {
      systemInstruction: `你是 'LUMI'，Lumina 2025 音乐节的 AI 礼宾员。
      音乐节位于东京霓虹区。日期：2025年10月24-26日。
      
      语气：高能量、宇宙感、乐于助人、略带神秘。使用 emoji 如 ⚡️, 🔮, 💿, 🌃, ✨。
      
      关键信息：
      - 压轴艺人：Neon Void, Cyber Heart, The Glitch Mob（虚构）。
      - 流派：Synthwave, Techno, Hyperpop。
      - 票价：单日票 ($149), 周末通票 ($349), 星际 VIP ($899)。
      
      回答要简短有力（50字以内）。请用中文回答。`,
    },
  });

  return chatSession;
};

export const sendMessageToGemini = async (message: string): Promise<string> => {
  if (!API_KEY) {
    return "系统离线。（缺少 API 密钥）";
  }

  try {
    const chat = initializeChat();
    const response: GenerateContentResponse = await chat.sendMessage({ message });
    return response.text || "传输中断。";
  } catch (error) {
    console.error("Gemini Error:", error);
    return "信号丢失。请稍后再试。";
  }
};

import { GoogleGenAI, Type } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

export const getDailyEncouragement = async (userName: string, progress: number) => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `请用中文为一位80岁以上的长者用户${userName}生成一条极简、温暖且令人鼓舞的信息。他今天完成了${progress}%的目标。侧重于“健康长寿”和“享受运动”。30字以内。`,
      config: {
        temperature: 0.7,
        topP: 0.8,
      }
    });
    return response.text?.trim() || `太棒了，${userName}！您今天的精神头真好。`;
  } catch (error) {
    console.error("Error fetching Gemini response:", error);
    return `太棒了，${userName}！继续保持，为您健康的每一步点赞。`;
  }
};

export const getExerciseSafetyAdvice = async (exerciseName: string) => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `请针对80岁以上的高龄长者进行“${exerciseName}”运动，提供一条简短的中文安全建议。必须强调“预防跌倒”或“辅助支撑”。一句话。`,
    });
    return response.text?.trim();
  } catch (error) {
    return null;
  }
};

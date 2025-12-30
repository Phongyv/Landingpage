import { GoogleGenAI } from "@google/genai";

const getAiClient = () => {
  const apiKey = process.env.API_KEY;
  if (!apiKey) {
    console.error("API_KEY is not set in environment variables.");
    throw new Error("API Key missing");
  }
  return new GoogleGenAI({ apiKey });
};

export const generateResponse = async (
  prompt: string,
  history: { role: string; parts: { text: string }[] }[]
): Promise<string> => {
  try {
    const ai = getAiClient();
    
    // We use a chat model to maintain context
    const chat = ai.chats.create({
      model: 'gemini-3-flash-preview',
      config: {
        systemInstruction: `Bạn là một trợ lý ảo am hiểu sâu sắc về Chùa Hương (Hương Sơn), Mỹ Đức, Hà Nội. 
        Nhiệm vụ của bạn là tư vấn cho các nhà đầu tư tiềm năng và khách du lịch.
        Hãy trả lời bằng tiếng Việt, giọng văn trang trọng, chuyên nghiệp nhưng cũng đầy cảm hứng và thi vị.
        Nhấn mạnh vào các tiềm năng phát triển du lịch nghỉ dưỡng, văn hóa tâm linh và bảo tồn thiên nhiên.
        Nếu được hỏi về số liệu chính xác mà bạn không chắc chắn, hãy đưa ra ước lượng dựa trên kiến thức chung hoặc gợi ý liên hệ ban quản lý.`,
      },
      history: history.map(h => ({
        role: h.role,
        parts: h.parts
      }))
    });

    const result = await chat.sendMessage({ message: prompt });
    return result.text || "Xin lỗi, tôi chưa thể trả lời câu hỏi này lúc này.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "Xin lỗi, hệ thống đang bận. Vui lòng thử lại sau.";
  }
};

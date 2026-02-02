
import { GoogleGenerativeAI } from "@google/generative-ai";


export const getCourseRecommendation = async (userGoal: string) => {
  // Initialize GoogleGenAI using a named parameter and direct process.env.API_KEY access as required.
  const ai = new GoogleGenerativeAI({ apiKey: process.env.API_KEY });
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `User Goal: ${userGoal}. Based on this goal, suggest which of our courses (UI/UX, Web Design, React/NextJS, MERN, Laravel, WordPress, Digital Marketing, Robotics) would be best. Provide a 2-sentence encouragement.`,
      config: {
        temperature: 0.7,
      }
    });
    return response.text;
  } catch (error) {
    console.error("Gemini Error:", error);
    return "I recommend checking our MERN Stack or Robotics courses for a great start!";
  }
};

export const generateStartupIdea = async (skills: string, niche: string) => {
  // Initialize GoogleGenAI using a named parameter and direct process.env.API_KEY access as required.
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-pro-preview',
      contents: `Generate a unique and feasible startup business idea for a student. 
      Skills: ${skills}
      Niche/Industry: ${niche}
      
      Format your response exactly like this:
      TITLE: [Catchy Name]
      THE PROBLEM: [1 sentence about a real problem]
      THE SOLUTION: [2 sentences about how the tech solves it]
      TECH STACK: [List 3-4 key technologies]
      REVENUE MODEL: [1 sentence on how it makes money]`,
      config: {
        temperature: 0.8,
      }
    });
    return response.text;
  } catch (error) {
    console.error("Startup Lab Error:", error);
    return "TITLE: LocalLink\nTHE PROBLEM: Small local vendors lack digital visibility.\nTHE SOLUTION: A hyper-local directory with real-time stock updates.\nTECH STACK: React Native, Node.js, MongoDB\nREVENUE MODEL: Small monthly subscription for premium listings.";
  }
};

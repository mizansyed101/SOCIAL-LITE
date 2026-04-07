import Groq from "groq-sdk";

const apiKey = process.env.GROQ_API_KEY;

// Mock function for development if API key is missing
async function mockGenerate(prompt: string) {
  console.warn("GROQ_API_KEY is missing. Using mock response.");
  await new Promise(resolve => setTimeout(resolve, 1000));
  return "This is a mock response from SocialPilot. Once you add your Groq API key to .env.local, real AI curation with Llama 3 will begin! #mock #socialpilot #groq";
}

export async function generateContent(prompt: string) {
  if (!apiKey) {
    return mockGenerate(prompt);
  }

  const groq = new Groq({ apiKey });

  try {
    const chatCompletion = await groq.chat.completions.create({
      messages: [
        {
          role: "system",
          content: "You are an expert social media curator for a high-end brand. Your tone is minimalist, sophisticated, and editorial."
        },
        {
          role: "user",
          content: prompt
        }
      ],
      model: "llama-3.3-70b-versatile",
      temperature: 0.7,
      max_tokens: 500,
    });

    return chatCompletion.choices[0]?.message?.content || "No response from Groq.";
  } catch (error) {
    console.error("Groq API Error:", error);
    return "Error generating content. Please check your Groq API key and connection.";
  }
}

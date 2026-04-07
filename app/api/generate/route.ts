import { NextResponse } from "next/server";
import { generateContent } from "@/lib/ai";
import { promoteToQueue, getProfile, getQueue } from "@/lib/storage";

export async function GET() {
  const data = await getQueue();
  return NextResponse.json(data);
}

export async function POST(req: Request) {
  try {
    const { prompt, promptId } = await req.json();

    const profile = await getProfile();
    const fullPrompt = `
      You are an expert social media curator for a high-end brand. 
      Tone: Minimalist, sophisticated, editorial.
      
      User Brand Context: ${profile.description}
      Keywords: ${profile.keywords.join(", ")}
      
      Inspiration / Topic: ${prompt}
      
      Task: Create a short, punchy social media post for Twitter/X and Threads based on the inspiration.
      Use evocative language. Keep it under 280 characters. 
      Do not use excessive hashtags.
    `;

    const generatedText = await generateContent(fullPrompt);

    // PERSISTENCE: Move to queue and update state
    const newPost = await promoteToQueue(promptId, generatedText);

    return NextResponse.json({ 
      success: true, 
      content: generatedText,
      postId: newPost?.id
    });
  } catch (error) {
    console.error("API Route Error:", error);
    return NextResponse.json({ 
      success: false, 
      error: "Failed to generate content" 
    }, { status: 500 });
  }
}

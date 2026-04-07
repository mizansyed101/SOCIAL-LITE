import { NextResponse } from "next/server";
import { addInspiration, getInspiration } from "@/lib/storage";

export async function GET() {
  const data = await getInspiration();
  return NextResponse.json(data);
}

export async function POST(req: Request) {
  try {
    const data = await req.json();
    
    // Add to storage
    const result = await addInspiration(data);

    return NextResponse.json({ success: !!result, data: result });
  } catch (error) {
    return NextResponse.json({ success: false, error: "Invalid data" }, { status: 400 });
  }
}

// OPTIONS handler for CORS preflight
export async function OPTIONS() {
  return new NextResponse(null, {
    status: 204,
    headers: {
      "Access-Control-Allow-Origin": "*",
      "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
      "Access-Control-Allow-Headers": "Content-Type",
    },
  });
}

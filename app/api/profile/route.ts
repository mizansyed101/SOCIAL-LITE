import { NextResponse } from "next/server";
import { getProfile, updateProfile } from "@/lib/storage";

export async function GET() {
  const data = await getProfile();
  return NextResponse.json(data);
}

export async function POST(req: Request) {
  try {
    const data = await req.json();
    const result = await updateProfile(data);
    return NextResponse.json({ success: !!result, data: result });
  } catch (error) {
    return NextResponse.json({ success: false }, { status: 400 });
  }
}

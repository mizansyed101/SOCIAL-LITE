import { NextResponse } from "next/server";
import { getQueue, removeFromQueue } from "@/lib/storage";

export async function GET() {
  const data = await getQueue();
  return NextResponse.json(data);
}

export async function DELETE(req: Request) {
  try {
    const { id } = await req.json();
    await removeFromQueue(id);
    return NextResponse.json({ success: true });
  } catch (error) {
    return NextResponse.json({ success: false }, { status: 400 });
  }
}

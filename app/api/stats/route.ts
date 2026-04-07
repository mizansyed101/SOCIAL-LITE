import { NextResponse } from "next/server";
import { getStats } from "@/lib/storage";

export async function GET() {
  const data = await getStats();
  return NextResponse.json(data);
}

import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
import { Trip } from "@/models/Trips";

export async function GET(req: NextRequest) {
  await connectDB();

  const trips = await Trip.find().sort({ createdAt: -1 }).limit(20);
  return NextResponse.json(trips);
}

import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
import { Trip } from "@/models/Trips";
import { auth } from "@/lib/auth";

export async function GET(req: NextRequest) {
  const session = await auth();

  if (!session?.user) {
    return { error: "Please Login or create new account " };
  }
  await connectDB();

  const trips = await Trip.find().sort({ createdAt: -1 }).limit(20);
  return NextResponse.json(trips);
}

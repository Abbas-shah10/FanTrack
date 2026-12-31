import { NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
import { Trip } from "@/models/Trips";

export async function DELETE({ params }: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await params;

    await connectDB();

    await Trip.findByIdAndDelete(id);

    return NextResponse.json({
      success: true,
      message: "Trip deleted successfully",
    });
  } catch (error) {
    return NextResponse.json(
      { error: "Server error" || error?.message },
      { status: 500 },
    );
  }
}

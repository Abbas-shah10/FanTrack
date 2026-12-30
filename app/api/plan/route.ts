import { generateObject } from "ai";
import { google } from "@ai-sdk/google";
import z from "zod";
import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
import { Trip } from "@/models/Trips";
import { auth } from "@/lib/auth";

export async function POST(request: NextRequest) {
  const session = await auth();

  const { userInput } = await request.json();

  if (!userInput || typeof userInput !== "string") {
    return Response.json({ error: "userInput is required" }, { status: 400 });
  }

  if (!session?.user) {
    return { error: "Please Sign In First" };
  }

  const {
    object: { city, eventDate, eventName, endDate },
  } = await generateObject({
    model: google("gemini-3.5-flash-lite"),
    output: "object",
    schema: z.object({
      city: z
        .string()
        .describe(
          "The city where the event is located, e.g., New York. If not mentioned, return an empty string",
        ),
      eventDate: z
        .string()
        .describe(
          "The date of the event, ISO format, e.g., 2026-12-12. If not mentioned, return an empty string",
        ),
      eventName: z
        .string()
        .describe(
          "The name of the event, e.g., Annual Tech Conference. If not mentioned, return an empty string",
        ),
      endDate: z
        .string()
        .describe(
          "Event end date, YYYY-MM-DD. If single-day, same as eventDate",
        ),
    }),
    messages: [
      {
        role: "user",
        content: `Extract the city, event date, and event name from this source text: "${userInput}"`,
      },
    ],
  });

  if (!city || !eventDate || !eventName) {
    return Response.json(
      {
        error:
          "Unable to extract complete event information, please provide the city, date, and event name",
      },
      { status: 400 },
    );
  }
  const { object: itinerary } = await generateObject({
    model: google("gemini-3.5-flash-lite"),
    schema: z.object({
      days: z.array(
        z.object({
          date: z.string(),
          activities: z.array(z.string()),
        }),
      ),
    }),
    prompt: `The user is going to attend "${eventName}" in ${city} on ${eventDate} to ${endDate}.
  Please generate a 1-day itinerary for them, including morning, afternoon, and evening activities. Return in the specified JSON format.`,
  });

  await connectDB();

  const existingEventName = await Trip.findOne({ eventName });

  if (existingEventName) {
    return NextResponse.json({ error: "Same event name also exists" });
  }

  const trip = await Trip.create({
    userInput: String(userInput),
    eventInfo: {
      eventName: eventName,
      city: city,
      eventDate: eventDate,
    },
    itinerary,
    status: "draft",
    userId: session?.user?.id,
  });

  if (!trip) {
    NextResponse.json({ error: "error Creating new Trip" }, { status: 400 });
  }

  return NextResponse.json({ itinerary, tripId: trip._id });
}

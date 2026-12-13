import { generateObject } from "ai";
import { google } from "@ai-sdk/google";
import z from "zod";
import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
import { Trip } from "@/models/Trips";

export async function POST(request: NextRequest) {
  const userInput = await request.json();

  const sourceText = `Join us for the ${userInput.eventName} in ${userInput.city} on ${userInput.eventDate}!`;

  const { object } = await generateObject({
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
        content: `Extract the city, event date, and event name from this source text: "${sourceText}"`,
      },
    ],
  });

  if (!object.city || !object.eventDate || !object.eventName) {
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
    prompt: `The user is going to attend "${object.eventName}" in ${object.city} on ${object.eventDate} to ${object.endDate}.
  Please generate a 1-day itinerary for them, including morning, afternoon, and evening activities. Return in the specified JSON format.`,
  });

  await connectDB();

  const trip = await Trip.create({
    userInput,
    eventInfo: {
      eventName: object.eventName,
      city: object.city,
      eventDate: object.eventDate,
    },
    itinerary,
    status: "draft",
  });

  if (!trip) {
    NextResponse.json({ error: "error Creating new Trip" }, { status: 400 });
  }

  return NextResponse.json({ eventInfo, itinerary, tripId: trip._id });
}

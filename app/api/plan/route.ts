import { generateObject } from "ai";
import { google } from "@ai-sdk/google";
import z from "zod";
import { NextRequest, NextResponse } from "next/server";

export async function POST(request: NextRequest) {
  const userInput = await request.json();
  const { object: eventInfo } = await generateObject({
    model: google("gemini-3.5-flash-lite"),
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
    }),
    prompt: `You are a data extraction assistant. Please extract information from the following user request:
"${userInput}"

Requirements:
- city: The city where the event is located
- eventDate: The date of the event (YYYY-MM-DD)
- eventName: The name of the event
If a field is not mentioned in the user request, return an empty string. Do not fabricate or fill in "Unknown".`,
  });

  if (!eventInfo.city || !eventInfo.eventDate || !eventInfo.eventName) {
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
    prompt: `The user is going to attend "${eventInfo.eventName}" in ${eventInfo.city} on ${eventInfo.eventDate}.
Please generate a 1-day itinerary for them, including morning, afternoon, and evening activities. Return in the specified JSON format.`,
  });

  return Response.json({ eventInfo, itinerary });
}

import { generateObject } from "ai";
import { google } from "@ai-sdk/google";
import z from "zod";
import { NextRequest, NextResponse } from "next/server";

const sourceText =
  "Join us for the Annual Tech Conference in New York on December 12, 2026!";

export async function POST(request: NextRequest) {
  const userInput = await request.json();
  console.log(userInput);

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
    prompt: `The user is going to attend "${object.eventName}" in ${object.city} on ${object.eventDate}.
  Please generate a 1-day itinerary for them, including morning, afternoon, and evening activities. Return in the specified JSON format.`,
  });

  return NextResponse.json({ object, itinerary });
}

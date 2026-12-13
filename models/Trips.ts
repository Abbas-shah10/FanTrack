import { Schema, model, models } from "mongoose";

const tripSchema = new Schema(
  {
    userInput: {
      type: String,
      required: true,
    },
    eventInfo: {
      eventName: { type: String, required: true },
      city: { type: String, required: true },
      eventDate: { type: Date, required: true },
    },
    itinerary: {
      days: [
        {
          date: { type: String },
          activities: [{ type: String }],
        },
      ],
    },
    status: {
      type: String,
      enum: ["draft", "confirmed", "failed"],
      default: "draft",
    },
    userId: {
      type: String,
      default: "demo-user", // placeholder until auth exists
    },
    stageTrace: [
      {
        stage: String,
        ms: Number,
      },
    ],
  },
  { timestamps: true },
);

export const Trip = models.Trip || model("Trip", tripSchema);

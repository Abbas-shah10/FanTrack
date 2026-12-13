"use client";
import axios from "axios";
import { useEffect } from "react";

export default function Home() {
  return (
    <div>
      <h1>Welcome to the Event Info Extractor</h1>
      <p>Enter your event details below to extract the city, date, and name.</p>
      <form method="POST" action="/api/plan">
        <textarea
          name="userInput"
          placeholder="Enter event details here..."
          required
        ></textarea>
        <button type="submit">Extract Info</button>
      </form>
    </div>
  );
}

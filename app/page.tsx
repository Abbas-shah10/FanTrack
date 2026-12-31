"use client";
import { useState, useEffect } from "react";
import { signOutAction } from "./actions/auth";

export default function Home() {
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [trips, setTrips] = useState<any[]>([]);
  const [deletePending, setDeletePending] = useState<boolean>(false);

  async function loadTrips() {
    const res = await fetch("/api/trips");
    setTrips(await res.json());
  }

  useEffect(() => {
    loadTrips();
  }, []);

  async function generate() {
    setLoading(true);
    try {
      await fetch("/api/plan", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ userInput: input }),
      });
      setInput("");
      await loadTrips();
    } finally {
      setLoading(false);
    }
  }

  async function deleteTripById(id: string) {
    await fetch(`/api/trips/${id}`, {
      method: "DELETE",
      headers: { "Content-Type": "application/json" },
    });

    setDeletePending(true);
  }

  return (
    <main className="p-8 max-w-3xl mx-auto">
      <div className="flex items-center justify-between mb-12">
        <h1 className="text-2xl font-bold mb-4">FanQuest</h1>
        <button
          onClick={signOutAction}
          className="px-3 py-2 bg-red-500 rounded-md hover:bg-red-200 transition-all"
        >
          Sign Out
        </button>
      </div>
      <div className="flex gap-2 mb-6">
        <input
          className="border p-2 flex-1 rounded"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="I want to go to the Annual Tech Conference in New York on 2026-12-12"
        />
        <button
          className="bg-black text-white px-4 rounded disabled:opacity-50"
          onClick={generate}
          disabled={loading || !input}
        >
          {loading ? "Planning…" : "Generate"}
        </button>
      </div>

      {loading && (
        <p className="text-gray-500 mb-4">
          AI is planning your trip (can take 10–40s)…
        </p>
      )}

      <h2 className="text-xl font-semibold mb-2">Saved Trips</h2>
      {trips.length === 0 && <p className="text-gray-500">No trips yet.</p>}
      {trips.map((trip) => (
        <div key={trip._id} className="border rounded p-4 mb-4">
          <div className="flex items-center justify-between">
            <h3 className="font-bold">{trip.eventInfo.eventName}</h3>
            <button
              onClick={() => deleteTripById(trip._id)}
              className="bg-red-600 hover:bg-red-400 transition-all px-2 py-2 rounded-md"
            >
              {deletePending ? "Deleting..." : "Delete"}
            </button>
          </div>
          <p className="text-sm text-gray-600">
            {trip.eventInfo.city} ·{" "}
            {new Date(trip.eventInfo.eventDate).toDateString()} · {trip.status}
          </p>
          {trip.itinerary.days.map((day: any) => (
            <div key={day._id} className="mt-2">
              <p className="font-medium">{day.date}</p>
              <ul className="list-disc ml-6 text-sm">
                {day.activities.map((a: string, i: number) => (
                  <li key={i}>{a}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      ))}
    </main>
  );
}

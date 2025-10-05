"use client";
import { useEffect, useState } from "react";
import { supabase } from "@/lib/Supabase";

export default function EventsPage() {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchEvents = async () => {
      const { data, error } = await supabase.from("events").select("*").order("date", { ascending: true });
      if (error) {
        console.error("Error fetching events:", error.message);
      } else {
        setEvents(data || []);
      }
      setLoading(false);
    };

    fetchEvents();
  }, []);

  return (
    <div className="p-6 max-w-5xl mx-auto">
      <h1 className="text-3xl font-bold text-center mb-6 text-blue-700">
        Upcoming Events 🎉
      </h1>

      {loading ? (
        <p>Loading events...</p>
      ) : events.length === 0 ? (
        <p className="text-gray-500 text-center">No events found 😕</p>
      ) : (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {events.map((event) => (
            <div
              key={event.id}
              className="bg-white border rounded-xl shadow-md hover:shadow-lg transition p-4"
            >
              {event.image && (
                <img
                  src={event.image}
                  alt={event.title}
                  className="w-full h-40 object-cover rounded-lg mb-3"
                />
              )}
              <h2 className="text-xl font-semibold text-blue-800">{event.title}</h2>
              <p className="text-gray-600 text-sm">{event.date}</p>
              <p className="mt-2 text-gray-700">{event.description}</p>
              {event.link && (
                <a
                  href={event.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-3 inline-block text-blue-600 hover:underline"
                >
                  Learn More →
                </a>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

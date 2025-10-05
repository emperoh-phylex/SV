"use client";
import { useState } from "react";
import { supabase } from "../../lib/Supabase";

export default function AdminPage() {
  const [mode, setMode] = useState("posts"); // posts or events
  const [formData, setFormData] = useState({
    title: "",
    summary: "",
    content: "",
    image: "",
    date: "",
    location: "",
    link: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const table = mode === "posts" ? "posts" : "events";

    const { error } = await supabase.from(table).insert([
      {
        title: formData.title,
        summary: formData.summary,
        content: formData.content,
        image: formData.image,
        date: formData.date,
        location: formData.location,
        link: formData.link,
      },
    ]);

    if (error) {
      console.error(error);
      alert("❌ Failed to add item.");
    } else {
      alert(`✅ ${mode === "posts" ? "Post" : "Event"} added successfully!`);
      setFormData({
        title: "",
        summary: "",
        content: "",
        image: "",
        date: "",
        location: "",
        link: "",
      });
    }
  };

  return (
    <div className="max-w-3xl mx-auto mt-8 p-6 bg-white shadow-md rounded-lg">
      <h1 className="text-3xl font-bold mb-6 text-center">Admin Portal</h1>

      {/* Switch between posts and events */}
      <div className="flex justify-center gap-4 mb-6">
        <button
          onClick={() => setMode("posts")}
          className={`px-4 py-2 rounded ${
            mode === "posts" ? "bg-blue-600 text-white" : "bg-gray-200"
          }`}
        >
          Manage Posts
        </button>
        <button
          onClick={() => setMode("events")}
          className={`px-4 py-2 rounded ${
            mode === "events" ? "bg-blue-600 text-white" : "bg-gray-200"
          }`}
        >
          Manage Events
        </button>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <input
          name="title"
          placeholder="Title"
          value={formData.title}
          onChange={handleChange}
          className="w-full p-2 border rounded"
          required
        />

        {mode === "posts" && (
          <>
            <input
              name="summary"
              placeholder="Summary"
              value={formData.summary}
              onChange={handleChange}
              className="w-full p-2 border rounded"
            />
            <textarea
              name="content"
              placeholder="Content"
              value={formData.content}
              onChange={handleChange}
              className="w-full p-2 border rounded h-24"
            />
          </>
        )}

        {mode === "events" && (
          <>
            <input
              name="date"
              placeholder="Date (e.g. Oct 10, 2025)"
              value={formData.date}
              onChange={handleChange}
              className="w-full p-2 border rounded"
            />
            <input
              name="location"
              placeholder="Location"
              value={formData.location}
              onChange={handleChange}
              className="w-full p-2 border rounded"
            />
            <input
              name="link"
              placeholder="Event link (optional)"
              value={formData.link}
              onChange={handleChange}
              className="w-full p-2 border rounded"
            />
          </>
        )}

        <input
          name="image"
          placeholder="Image URL"
          value={formData.image}
          onChange={handleChange}
          className="w-full p-2 border rounded"
        />

        <button
          type="submit"
          className="w-full bg-blue-600 text-white p-2 rounded hover:bg-blue-700"
        >
          Add {mode === "posts" ? "Post" : "Event"}
        </button>
      </form>
      {/* ---------------- Add New Event ---------------- */}
<h2 className="text-2xl font-bold mt-8 mb-3 text-blue-600">Add New Event</h2>
<form
  onSubmit={async (e) => {
    e.preventDefault();
    const { data, error } = await supabase.from("events").insert([
      {
        title: e.target.title.value,
        date: e.target.date.value,
        description: e.target.description.value,
        link: e.target.link.value,
        image: e.target.image.value,
      },
    ]);
    if (error) {
      console.error("Event insert error:", error.message);
      alert("❌ Failed to add event.");
    } else {
      alert("✅ Event added successfully!");
      e.target.reset();
    }
  }}
  className="space-y-3 border p-4 rounded-xl shadow bg-white"
>
  <input name="title" placeholder="Event Title" required className="border p-2 w-full rounded" />
  <input name="date" placeholder="Event Date (e.g. Oct 15, 2025)" required className="border p-2 w-full rounded" />
  <textarea name="description" placeholder="Event Description" className="border p-2 w-full rounded"></textarea>
  <input name="link" placeholder="Event Link (optional)" className="border p-2 w-full rounded" />
  <input name="image" placeholder="Image URL (optional)" className="border p-2 w-full rounded" />
  <button type="submit" className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700">
    Add Event
  </button>
</form>

    </div>
  );
}

"use client";
import { useEffect, useState } from "react";
import { supabase } from "../../lib/Supabase";


import Link from "next/link";

export default function HomePage() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchPosts = async () => {
      const { data, error } = await supabase.from("posts").select("*");
      if (error) console.error("Error fetching posts:", error.message);
      else setPosts(data || []);
      setLoading(false);
    };
    fetchPosts();
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-b from-sky-100 via-white to-teal-50">
      {/* 🌴 Hero Section */}
      <header className="text-center py-16 px-4 bg-gradient-to-r from-cyan-400 via-teal-400 to-lime-300 rounded-b-[3rem] shadow-lg">
        <h1 className="text-5xl md:text-6xl font-extrabold text-white drop-shadow-lg">
          Swahili Vibez 🏝️
        </h1>
        <p className="text-lg md:text-xl mt-4 text-white/90 max-w-2xl mx-auto">
          Discover coastal culture, trending stories, and island inspiration —
          from Mombasa to the world 🌍
        </p>
      </header>

      {/* 🌺 Posts Section */}
      <main className="p-6 md:p-10">
        {loading ? (
          <p className="text-center text-gray-500 text-lg animate-pulse">
            Loading vibez...
          </p>
        ) : posts.length === 0 ? (
          <p className="text-center text-gray-600 text-lg">
            No posts yet 😕 — come back soon for fresh stories!
          </p>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 mt-8">
            {posts.map((post) => (
              <Link
                href={`/blogs/${post.id}`}
                key={post.id}
                className="group border border-gray-200 rounded-3xl overflow-hidden bg-white shadow-md hover:shadow-xl transition duration-300"
              >
                <div className="relative">
                  <img
                    src={post.image}
                    alt={post.title}
                    className="w-full h-56 object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent opacity-0 group-hover:opacity-100 transition"></div>
                </div>
                <div className="p-5">
                  <h2 className="font-bold text-xl text-gray-800 group-hover:text-teal-600 transition">
                    {post.title}
                  </h2>
                  <p className="text-gray-600 mt-2 text-sm line-clamp-3">
                    {post.summary}
                  </p>
                  <div className="mt-4 flex items-center justify-between text-sm text-teal-500 font-medium">
                    <span>Read More →</span>
                    <span>{new Date(post.created_at).toLocaleDateString()}</span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}
      </main>

      {/* 🌊 Footer */}
      <footer className="text-center py-8 text-gray-500 text-sm">
        © {new Date().getFullYear()} Swahili Vibez • Crafted with 🌴 by the Coast
      </footer>
    </div>
  );
}

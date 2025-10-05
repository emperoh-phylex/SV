"use client";
import Link from "next/link";
import { useState } from "react";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="bg-gradient-to-r from-yellow-400 via-red-500 to-orange-500 shadow-lg sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          {/* Logo / Title */}
          <Link href="/" className="text-white text-2xl font-bold tracking-wide">
            Swahili Vibez
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex space-x-8">
            <Link href="/" className="text-white hover:text-yellow-200 transition">Home</Link>
            <Link href="/events" className="text-white hover:text-yellow-200 transition">Upcoming Events</Link>
            <Link href="/about" className="text-white hover:text-yellow-200 transition">About</Link>
            <Link href="/contact" className="text-white hover:text-yellow-200 transition">Contact</Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="md:hidden text-white focus:outline-none"
          >
            {menuOpen ? "✕" : "☰"}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="md:hidden bg-gradient-to-r from-yellow-400 via-red-500 to-orange-500 px-4 py-2 space-y-2">
          <Link href="/" className="block text-white hover:text-yellow-200">Home</Link>
          <Link href="/events" className="block text-white hover:text-yellow-200">Upcoming Events</Link>
          <Link href="/about" className="block text-white hover:text-yellow-200">About</Link>
          <Link href="/contact" className="block text-white hover:text-yellow-200">Contact</Link>
        </div>
      )}
    </nav>
  );
}

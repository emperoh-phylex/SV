import "./globals.css";
import Link from "next/link";

export const metadata = {
  title: "Swahili Vibez Blog",
  description: "Hot Swahili trends, events, and stories",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="bg-gray-50 text-gray-800">
        {/* Navbar */}
        <nav className="bg-amber-500 text-white px-8 py-4 flex justify-between items-center shadow-md">
          <h1 className="text-2xl font-bold">Swahili Vibez</h1>
          <ul className="flex gap-6 text-lg">
            <li><Link href="/">Home</Link></li>
            <li><Link href="/events">Events</Link></li>
            <li><Link href="/about">About</Link></li>
            <li><Link href="/contact">Contact</Link></li>
          </ul>
        </nav>

        <main className="min-h-screen p-6">{children}</main>

        <footer className="bg-gray-900 text-white text-center py-4">
          <p>© 2025 Swahili Vibez. All rights reserved.</p>
        </footer>
      </body>
    </html>
  );
}

import "@/styles/globals.css";
import { useState } from "react";
import { useRouter } from "next/router";
import Link from "next/link";

export default function App({ Component, pageProps }) {
  const [isAdmin, setIsAdmin] = useState(false);
  const router = useRouter;

  return (
    <div className="min-h-screen bg-gray-50">
      <nav className="bg-white shadow-lg sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex justify-between items-center py-4">
            <Link href="/" className="text-2xl font-bold text-blue-600">
              🇺🇿 Travel Uzbekistan
            </Link>
            <div className="flex space-x-6">
              <Link href="/" className="text-gray-700 hover:text-blue-600 transition">
                Bosh Sahifa
              </Link>
              <Link href="/restaurants" className="text-gray-700 hover:text-blue-600 transition">
                Restoranlar
              </Link>
              <Link href="/hotels" className="text-gray-700 hover:text-blue-600 transition">
                Hotellar
              </Link>
              <Link href="/tours" className="text-gray-700 hover:text-blue-600 transition">
                Tur Paketlar
              </Link>
              <Link href="/admin" className="text-gray-700 hover:text-blue-600 transition">
                Admin
              </Link>
            </div>
          </div>
        </div>
      </nav>
      <Component {...pageProps} />
      <footer className="bg-gray-800 text-white py-8 mt-12">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <p className="text-lg">© 2026 Travel Uzbekistan - O'zbekiston bo'ylab sayohat</p>
          <p className="text-gray-400 mt-2">Eng chiroyli joylarni kashf eting</p>
        </div>
      </footer>
    </div>
  );
}

"use client";
import Link from "next/link";
import { HiBookOpen, HiMagnifyingGlass, HiBookmark } from "react-icons/hi2";

export default function Navbar() {
  return (
    <nav className="bg-white shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex items-center">
            <Link href="/" className="flex items-center">
              <HiBookOpen className="w-6 h-6 text-blue-500" />
              <span className="ml-2 text-xl font-bold text-gray-900">
                MangaHub
              </span>
            </Link>
          </div>
          <div className="flex items-center space-x-4">
            <Link href="/search" className="text-gray-700 hover:text-blue-500">
              <HiMagnifyingGlass className="w-6 h-6" />
            </Link>
            <Link
              href="/bookmarks"
              className="text-gray-700 hover:text-blue-500"
            >
              <HiBookmark className="w-6 h-6" />
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
}

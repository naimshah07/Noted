"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-[#FFF8F2]/80 backdrop-blur-md shadow-sm border-b border-[#D9CFC5]"
          : "bg-transparent"
      }`}
    >
      <nav className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6">
        <Link href="/" className="text-2xl font-bold text-orange-500">
          Noted<span className="text-black">.</span>
        </Link>

        <ul className="hidden gap-8 text-sm font-medium md:flex">
          <li>
            <Link
              href="/#features"
              className="cursor-pointer transition hover:text-orange-500"
            >
              Features
            </Link>
          </li>
          <li>
            <Link
              href="/#features"
              className="cursor-pointer transition hover:text-orange-500"
            >
              Pricing
            </Link>
          </li>
          <li>
            <Link
              href="/dashboard"
              className="cursor-pointer transition hover:text-orange-500"
            >
              Discover
            </Link>
          </li>
          <li>
            <Link
              href="/contact"
              className="cursor-pointer transition hover:text-orange-500"
            >
              About
            </Link>
          </li>
        </ul>

        <div className="flex items-center gap-3">
          <Link
            href="/login"
            className="rounded-full border px-5 py-2 transition hover:border-orange-500 hover:text-orange-500"
          >
            Log In
          </Link>

          <Link
            href="/signup"
            className="rounded-full bg-orange-500 px-5 py-2 text-white transition hover:bg-orange-600"
          >
            Sign Up
          </Link>
        </div>
      </nav>
    </header>
  );
}

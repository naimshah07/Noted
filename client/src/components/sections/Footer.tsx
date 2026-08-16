import Link from "next/link";

export default function Footer() {
  return (
    <footer className="border-t bg-[#FFF8F2] py-10">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6">
        <div>
          <Link href="/" className="text-2xl font-bold text-orange-500">
            Noted
          </Link>

          <p className="mt-2 text-sm text-gray-500">Modern Note Taking App</p>
        </div>

        <div className="flex gap-8 text-sm text-gray-600">
          <Link href="/" className="hover:text-orange-500 transition">
            Home
          </Link>
          <Link href="/#features" className="hover:text-orange-500 transition">
            Features
          </Link>
          <Link href="/#testimonials" className="hover:text-orange-500 transition">
            Testimonials
          </Link>
          <Link href="/contact" className="hover:text-orange-500 transition">
            Contact
          </Link>
        </div>
      </div>

      <p className="mt-8 text-center text-sm text-gray-500">
        © 2026 Noted. All rights reserved.
      </p>
    </footer>
  );
}

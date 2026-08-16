import Link from "next/link";
import Image from "next/image";

export default function Hero() {
  return (
    <section className="mx-auto flex min-h-[calc(100vh-80px)] max-w-7xl items-center justify-between px-6">
      <div className="max-w-xl">
        <span className="rounded-full bg-orange-100 px-4 py-2 text-sm font-medium text-orange-500">
          📒 Modern Note Taking
        </span>

        <h1 className="mt-6 text-6xl font-bold leading-tight">
          Write ideas.
          <br />
          Stay organized.
          <br />
          Work smarter.
        </h1>

        <p className="mt-6 text-lg text-gray-600">
          Capture your thoughts, organize your notes and access them anywhere
          with Noted.
        </p>

        <div className="mt-8 flex gap-4">
          <Link
            href="/signup"
            className="rounded-full bg-orange-500 px-6 py-3 text-white transition hover:bg-orange-600"
          >
            Get Started
          </Link>

          <Link
            href="/#features"
            className="rounded-full border px-6 py-3 transition hover:border-orange-500 hover:text-orange-500"
          >
            Learn More
          </Link>
        </div>
      </div>

      <div className="hidden lg:block">
        <Image
          src="/images/hero-illustration.svg"
          alt="Hero Illustration"
          width={550}
          height={550}
          priority
          className="h-auto w-[125%] object-cover"
        />
      </div>
    </section>
  );
}

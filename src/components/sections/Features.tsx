import Link from "next/link";
import Image from "next/image";

export default function Features() {
  return (
    <section id="features" className="bg-[#FFF8F2] py-28">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-orange-500">
            FEATURES
          </p>

          <h2 className="mt-4 text-4xl font-bold leading-tight text-gray-900 md:text-5xl">
            Powerful Features
            <br />
            for Better Productivity
          </h2>
        </div>

        <div className="mt-20 grid grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <div className="w-full max-w-[300px] rounded-2xl border border-[#4A2B1F] bg-white p-6 shadow-[4px_4px_0px_#D9D9D9]">
            <h4 className="text-lg font-semibold">Web Design</h4>

            <p className="mt-2 text-xs leading-5 text-gray-500">
              Web design is a process of making a website for the user.
            </p>

            <div className="mt-6">
              <h5 className="font-semibold">Goals</h5>

              <p className="mt-2 text-xs leading-5 text-gray-500">
                The goal is to make the website easy to use for the user and
                drive the necessary growth.
              </p>
            </div>

            <div className="mt-6">
              <h5 className="font-semibold">What to do?</h5>

              <ul className="mt-2 space-y-2 text-xs text-gray-500">
                <li>[ ] Conduct Research</li>
                <li>[ ] Develop Wireframes</li>
              </ul>
            </div>
          </div>

          <div>
            <h3 className="text-4xl font-medium text-orange-500">
              Write Notes
            </h3>

            <p className="mt-3 text-gray-500">Write any notes you want.</p>

            <Link
              href="/signup"
              className="mt-6 inline-flex rounded-full bg-orange-500 px-6 py-3 text-white transition hover:bg-orange-600"
            >
              Try Now
            </Link>
          </div>
        </div>

        <div className="mt-24 grid grid-cols-1 items-start gap-12 lg:grid-cols-2 lg:gap-20">
          <div className="pt-8">
            <h3 className="text-4xl font-bold text-orange-500 md:text-5xl">
              Plan your day
            </h3>

            <p className="mt-4 text-lg text-gray-500">
              Make sure your day is well planned.
            </p>

            <Link
              href="/dashboard"
              className="mt-8 inline-flex rounded-full bg-orange-500 px-6 py-3 text-white transition hover:bg-orange-600"
            >
              Try Now
            </Link>
          </div>

          <div className="flex w-full max-w-[420px] flex-col gap-6">
            <div className="flex h-[90px] items-center justify-between rounded-2xl border border-neutral-300 bg-white px-6 shadow-sm">
              <div>
                <p className="text-sm text-gray-500">Today</p>
                <h4 className="mt-1 text-lg font-semibold">March 28, 2026</h4>
              </div>

              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-orange-500 text-sm font-semibold text-white">
                Cal
              </div>
            </div>

            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
              <div className="rounded-2xl border border-neutral-300 bg-white p-5 shadow-sm">
                <h4 className="font-semibold">Today&apos;s Tasks</h4>

                <ul className="mt-4 space-y-3 text-sm text-gray-600">
                  <li>[x] Team Meeting</li>
                  <li>[x] UI Design</li>
                  <li>[ ] Read Notes</li>
                  <li>[ ] Workout</li>
                </ul>
              </div>

              <div className="rounded-2xl border border-neutral-300 bg-white p-5 shadow-sm">
                <h4 className="font-semibold">Reminder</h4>

                <p className="mt-4 text-sm text-gray-500">
                  Finish your assignments before 8 PM.
                </p>

                <button className="mt-6 rounded-full bg-orange-500 px-4 py-2 text-sm text-white hover:bg-orange-600 transition">
                  Done
                </button>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-28 grid grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-20">
          <div className="flex w-full max-w-[420px] flex-col gap-6">
            <div className="h-[90px] rounded-2xl border border-neutral-300 bg-white shadow-sm" />
            <div className="h-[220px] rounded-2xl border border-neutral-300 bg-white shadow-sm" />
          </div>

          <div>
            <h3 className="text-4xl font-bold text-orange-500 md:text-5xl">
              Learn facts
            </h3>

            <p className="mt-4 text-lg text-gray-500">
              It keeps your mind sharp.
            </p>

            <Link
              href="/signup"
              className="mt-8 inline-flex rounded-full bg-orange-500 px-6 py-3 text-white transition hover:bg-orange-600"
            >
              Try Now
            </Link>
          </div>
        </div>

        <div className="mt-28">
          <div className="text-center">
            <h3 className="text-4xl font-bold text-orange-500 md:text-5xl">
              Notes from Class
            </h3>

            <p className="mt-4 text-lg text-gray-500">
              Never forget what your teacher says.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 justify-items-center gap-8 sm:grid-cols-2">
            <div className="h-[250px] w-full max-w-[300px] rounded-2xl border border-neutral-300 bg-white shadow-sm" />
            <div className="h-[250px] w-full max-w-[300px] rounded-2xl border border-neutral-300 bg-white shadow-sm" />
          </div>

          <div className="mt-10 flex justify-center">
            <Link
              href="/dashboard"
              className="rounded-full bg-orange-500 px-6 py-3 text-white transition hover:bg-orange-600"
            >
              Try Now
            </Link>
          </div>
        </div>

        <section className="mt-28 border-y border-[#D9CFC5] py-12">
          <h2 className="mb-10 text-center text-4xl font-medium text-[#4A2B1F]">
            Trusted by Companies
          </h2>

          <div className="overflow-hidden">
            <div className="flex w-max animate-marquee items-center">
              <Image
                src="/images/frame94.svg"
                alt="Company Logos"
                width={1440}
                height={36}
                className="h-10 w-auto"
              />

              <Image
                src="/images/frame94.svg"
                alt="Company Logos"
                width={1440}
                height={36}
                className="ml-24 h-10 w-auto"
              />
            </div>
          </div>
        </section>
      </div>
    </section>
  );
}

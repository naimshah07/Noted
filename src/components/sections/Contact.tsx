import Link from "next/link";

export default function Contact() {
  return (
    <section id="contact" className="bg-orange-500 py-24">
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-16 px-6 lg:grid-cols-2">
        {/* Left */}
        <div className="text-white">
          <p className="text-sm font-semibold uppercase tracking-[0.2em]">
            CONTACT
          </p>

          <h2 className="mt-4 text-5xl font-bold leading-tight">
            Let&apos;s build
            <br />
            something amazing
            <br />
            together.
          </h2>

          <p className="mt-6 max-w-md text-orange-100">
            Have a question or feedback? We&apos;d love to hear from you.
            Fill out the form and we&apos;ll get back to you soon.
          </p>

          <Link
            href="/contact"
            className="mt-8 inline-flex rounded-full bg-white px-8 py-4 font-semibold text-orange-500 transition hover:bg-orange-50"
          >
            Go to Contact Page →
          </Link>
        </div>

        {/* Right */}
        <form className="rounded-3xl bg-white p-8 shadow-xl">
          <input
            type="text"
            placeholder="Your Name"
            className="mb-5 w-full rounded-xl border p-4 outline-none focus:border-orange-500"
          />

          <input
            type="email"
            placeholder="Email Address"
            className="mb-5 w-full rounded-xl border p-4 outline-none focus:border-orange-500"
          />

          <textarea
            rows={5}
            placeholder="Your Message"
            className="mb-6 w-full rounded-xl border p-4 outline-none focus:border-orange-500"
          />

          <button
            type="submit"
            className="w-full rounded-xl bg-orange-500 py-4 font-semibold text-white transition hover:bg-orange-600"
          >
            Send Message
          </button>
        </form>
      </div>
    </section>
  );
}

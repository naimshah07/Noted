import Link from "next/link";

export default function ContactPage() {
  return (
    <main className="bg-[#FFF8F2] pt-28 pb-16">
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-start gap-16 px-6 lg:grid-cols-2">
        <div className="lg:sticky lg:top-32">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-orange-500">
            CONTACT
          </p>
          <h2 className="mt-4 text-5xl font-bold leading-tight text-[#4A2B1F]">
            Let&apos;s build
            <br />
            something amazing
            <br />
            together.
          </h2>
          <p className="mt-6 max-w-md text-gray-500 text-lg">
            Have a question or feedback? We&apos;d love to hear from you. Fill out the form and we&apos;ll get back to you soon.
          </p>

          <div className="mt-10 space-y-6">
            <div className="flex items-center gap-4">
              <div className="h-12 w-12 rounded-xl bg-orange-500/10 flex items-center justify-center text-orange-500 text-xl">
                📧
              </div>
              <div>
                <p className="text-sm text-gray-500">Email</p>
                <p className="font-semibold text-[#4A2B1F]">hello@noted.app</p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <div className="h-12 w-12 rounded-xl bg-orange-500/10 flex items-center justify-center text-orange-500 text-xl">
                📍
              </div>
              <div>
                <p className="text-sm text-gray-500">Office</p>
                <p className="font-semibold text-[#4A2B1F]">123 Product Street, Remote</p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <div className="h-12 w-12 rounded-xl bg-orange-500/10 flex items-center justify-center text-orange-500 text-xl">
                💬
              </div>
              <div>
                <p className="text-sm text-gray-500">Live chat</p>
                <p className="font-semibold text-[#4A2B1F]">Mon-Fri, 9am — 6pm</p>
              </div>
            </div>
          </div>

          <p className="mt-10">
            <Link href="/" className="text-sm text-gray-500 hover:underline">
              ← Back to home
            </Link>
          </p>
        </div>

        <form className="rounded-3xl bg-white p-8 shadow-xl border border-[#D9CFC5]">
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                First Name
              </label>
              <input
                type="text"
                placeholder="Jane"
                className="w-full rounded-xl border p-4 outline-none focus:border-orange-500"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Last Name
              </label>
              <input
                type="text"
                placeholder="Doe"
                className="w-full rounded-xl border p-4 outline-none focus:border-orange-500"
                required
              />
            </div>
          </div>

          <div className="mt-5">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Email
            </label>
            <input
              type="email"
              placeholder="you@example.com"
              className="w-full rounded-xl border p-4 outline-none focus:border-orange-500"
              required
            />
          </div>

          <div className="mt-5">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Subject
            </label>
            <select className="w-full rounded-xl border p-4 outline-none focus:border-orange-500 bg-white">
              <option>General Inquiry</option>
              <option>Report a Bug</option>
              <option>Feature Request</option>
              <option>Billing / Account</option>
              <option>Partnerships</option>
            </select>
          </div>

          <div className="mt-5">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Your Message
            </label>
            <textarea
              rows={7}
              placeholder="Tell us more..."
              className="w-full rounded-xl border p-4 outline-none focus:border-orange-500 resize-none"
              required
            />
          </div>

          <button
            type="submit"
            className="mt-6 w-full rounded-xl bg-orange-500 py-4 font-semibold text-white transition hover:bg-orange-600"
          >
            Send Message
          </button>

          <p className="mt-4 text-xs text-center text-gray-400">
            We usually reply within 24 hours.
          </p>
        </form>
      </div>
    </main>
  );
}

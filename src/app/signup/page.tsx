import Link from "next/link";

export default function SignupPage() {
  return (
    <main className="min-h-screen bg-[#FFF8F2] pt-28 pb-16">
      <div className="mx-auto max-w-md px-6">
        <div className="rounded-3xl bg-white p-8 shadow-xl border border-[#D9CFC5]">
          <div className="text-center mb-8">
            <h1 className="text-3xl font-bold text-[#4A2B1F]">
              Create account
            </h1>
            <p className="mt-2 text-gray-500">
              Start organizing your notes with Noted
            </p>
          </div>

          <form className="space-y-5">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Full Name
              </label>
              <input
                type="text"
                placeholder="John Doe"
                className="w-full rounded-xl border p-4 outline-none focus:border-orange-500"
                required
              />
            </div>

            <div>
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

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Password
              </label>
              <input
                type="password"
                placeholder="Min. 8 characters"
                className="w-full rounded-xl border p-4 outline-none focus:border-orange-500"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Confirm Password
              </label>
              <input
                type="password"
                placeholder="Re-enter password"
                className="w-full rounded-xl border p-4 outline-none focus:border-orange-500"
                required
              />
            </div>

            <label className="flex items-start gap-2 text-sm text-gray-600">
              <input type="checkbox" className="mt-1" required />
              <span>
                I agree to the{" "}
                <Link href="#" className="text-orange-500 hover:underline">
                  Terms
                </Link>{" "}
                and{" "}
                <Link href="#" className="text-orange-500 hover:underline">
                  Privacy Policy
                </Link>
              </span>
            </label>

            <button
              type="submit"
              className="w-full rounded-xl bg-orange-500 py-4 font-semibold text-white transition hover:bg-orange-600"
            >
              Create Account
            </button>
          </form>

          <div className="my-6 flex items-center gap-4 text-sm text-gray-400">
            <div className="flex-1 h-px bg-gray-200" />
            <span>or sign up with</span>
            <div className="flex-1 h-px bg-gray-200" />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <button className="rounded-xl border py-3 text-sm font-medium hover:bg-gray-50 transition">
              Google
            </button>
            <button className="rounded-xl border py-3 text-sm font-medium hover:bg-gray-50 transition">
              GitHub
            </button>
          </div>

          <p className="mt-8 text-center text-sm text-gray-600">
            Already have an account?{" "}
            <Link href="/login" className="text-orange-500 font-semibold hover:underline">
              Log in
            </Link>
          </p>

          <p className="mt-4 text-center">
            <Link href="/" className="text-sm text-gray-500 hover:underline">
              ← Back to home
            </Link>
          </p>
        </div>
      </div>
    </main>
  );
}

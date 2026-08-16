import Link from "next/link";

export default function LoginPage() {
  return (
    <main className="min-h-screen bg-[#FFF8F2] pt-28 pb-16">
      <div className="mx-auto max-w-md px-6">
        <div className="rounded-3xl bg-white p-8 shadow-xl border border-[#D9CFC5]">
          <div className="text-center mb-8">
            <h1 className="text-3xl font-bold text-[#4A2B1F]">
              Welcome back
            </h1>
            <p className="mt-2 text-gray-500">
              Log in to your Noted account
            </p>
          </div>

          <form className="space-y-5">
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
                placeholder="••••••••"
                className="w-full rounded-xl border p-4 outline-none focus:border-orange-500"
                required
              />
            </div>

            <div className="flex items-center justify-between text-sm">
              <label className="flex items-center gap-2 text-gray-600">
                <input type="checkbox" />
                Remember me
              </label>
              <Link href="#" className="text-orange-500 hover:underline">
                Forgot password?
              </Link>
            </div>

            <button
              type="submit"
              className="w-full rounded-xl bg-orange-500 py-4 font-semibold text-white transition hover:bg-orange-600"
            >
              Log In
            </button>
          </form>

          <div className="my-6 flex items-center gap-4 text-sm text-gray-400">
            <div className="flex-1 h-px bg-gray-200" />
            <span>or</span>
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
            Don&apos;t have an account?{" "}
            <Link href="/signup" className="text-orange-500 font-semibold hover:underline">
              Sign up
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

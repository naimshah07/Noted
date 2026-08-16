import Link from "next/link";

export default function DashboardPage() {
  const sampleNotes = [
    {
      title: "Web Design",
      body: "Web design is a process of making a website for the user. Focus on UX first.",
      color: "bg-white",
    },
    {
      title: "Goals for Q4",
      body: "Ship landing page, setup auth, onboarding flow + dashboard analytics.",
      color: "bg-orange-50",
    },
    {
      title: "Groceries 🛒",
      body: "Milk, Bread, Eggs, Coffee, Vegetables, Fruits, Butter.",
      color: "bg-green-50",
    },
    {
      title: "Meeting notes",
      body: "Sync on Tuesday 3 PM. Discuss roadmap + sprint retro.",
      color: "bg-blue-50",
    },
  ];

  return (
    <main className="min-h-screen bg-[#FFF8F2] pt-28 pb-16">
      <div className="mx-auto max-w-7xl px-6">
        <div className="flex items-start justify-between flex-wrap gap-4">
          <div>
            <h1 className="text-4xl font-bold text-[#4A2B1F]">
              Good day, User 👋
            </h1>
            <p className="mt-2 text-gray-500">
              Here&apos;s what&apos;s happening with your notes today.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <div className="relative">
              <input
                type="text"
                placeholder="Search notes..."
                className="w-72 rounded-full border bg-white pl-12 pr-5 py-3 outline-none focus:border-orange-500"
              />
              <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400">
                🔍
              </span>
            </div>
            <button className="rounded-full bg-orange-500 px-6 py-3 font-semibold text-white transition hover:bg-orange-600">
              + New Note
            </button>
          </div>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-8 md:grid-cols-4">
          <div className="rounded-2xl border border-neutral-300 bg-white p-6 shadow-sm">
            <p className="text-sm text-gray-500">Total Notes</p>
            <h3 className="mt-2 text-3xl font-bold text-orange-500">24</h3>
          </div>
          <div className="rounded-2xl border border-neutral-300 bg-white p-6 shadow-sm">
            <p className="text-sm text-gray-500">Pinned</p>
            <h3 className="mt-2 text-3xl font-bold text-orange-500">5</h3>
          </div>
          <div className="rounded-2xl border border-neutral-300 bg-white p-6 shadow-sm">
            <p className="text-sm text-gray-500">Archived</p>
            <h3 className="mt-2 text-3xl font-bold text-orange-500">3</h3>
          </div>
          <div className="rounded-2xl border border-neutral-300 bg-white p-6 shadow-sm">
            <p className="text-sm text-gray-500">Tags</p>
            <h3 className="mt-2 text-3xl font-bold text-orange-500">8</h3>
          </div>
        </div>

        <div className="mt-12">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold text-[#4A2B1F]">Recent Notes</h2>
            <Link href="#" className="text-orange-500 font-semibold hover:underline">
              View all →
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {sampleNotes.map((n, i) => (
              <div
                key={i}
                className={`rounded-2xl border border-[#4A2B1F]/20 p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-md ${n.color}`}
              >
                <div className="flex items-start justify-between">
                  <h4 className="font-semibold text-[#4A2B1F]">{n.title}</h4>
                  <span className="text-orange-500 cursor-pointer">📌</span>
                </div>
                <p className="mt-3 text-sm leading-6 text-gray-600">
                  {n.body}
                </p>
                <div className="mt-6 flex items-center justify-between text-xs text-gray-400">
                  <span>Aug 12, 2026</span>
                  <div className="flex gap-2">
                    <span className="cursor-pointer hover:text-orange-500">✏️</span>
                    <span className="cursor-pointer hover:text-red-500">🗑️</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-12 rounded-3xl border border-orange-500/30 bg-orange-500/10 p-10 flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <h3 className="text-2xl font-bold text-[#4A2B1F]">
              Note: Backend is coming soon ✨
            </h3>
            <p className="mt-2 text-gray-600">
              This dashboard is a placeholder. Once backend is connected, notes will load from DB.
            </p>
          </div>
          <Link
            href="/"
            className="rounded-full bg-orange-500 px-8 py-4 font-semibold text-white transition hover:bg-orange-600 whitespace-nowrap"
          >
            Back to Home
          </Link>
        </div>
      </div>
    </main>
  );
}

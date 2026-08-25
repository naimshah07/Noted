import Link from "next/link";
import Image from "next/image";

export default function CTA() {
  return (
    <section className="bg-[#FFF8F2] py-28">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-16 px-6">
        {/* Left */}
        <div className="max-w-xl">
          <h2 className="text-5xl font-bold leading-tight text-[#4A2B1F]">
            Ready to take
            <br />
            your notes to
            <br />
            the next level?
          </h2>

          <p className="mt-6 text-lg text-gray-500">
            Organize your ideas, boost productivity and never miss an important note again.
          </p>

          <Link
            href="/signup"
            className="mt-8 inline-flex rounded-full bg-orange-500 px-8 py-4 text-white transition hover:bg-orange-600"
          >
            Get Started
          </Link>
        </div>

        {/* Right */}
        <div>
          <Image
            src="/images/coding.svg"
            alt="Coding Illustration"
            width={520}
            height={520}
            className="w-[500px]"
            priority
          />
        </div>
      </div>
    </section>
  );
}

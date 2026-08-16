
import Image from "next/image";
import { testimonials } from "@/constants/testimonials";

export default function Testimonials() {
  return (
    <section className="bg-[#FFF8F2] py-28">
      <div className="mx-auto max-w-7xl px-6">

        <div className="text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-orange-500">
            TESTIMONIALS
          </p>

          <h2 className="mt-4 text-5xl font-bold text-[#4A2B1F]">
            What the clients say
          </h2>
        </div>

        <div className="mt-20 grid gap-8 md:grid-cols-2 lg:grid-cols-3">

          {testimonials.map((testimonial) => (
            <div
              key={testimonial.id}
              className={`rounded-3xl border border-[#4A2B1F] bg-white p-6 ${testimonial.shadow}`}
            >
              <div className="flex items-center gap-4">

                <Image
                  src={testimonial.image}
                  alt={testimonial.name}
                  width={60}
                  height={60}
                  className="rounded-full"
                />

                <div>
                  <h3 className="font-semibold text-[#4A2B1F]">
                    {testimonial.name}
                  </h3>

                  <p className="text-sm text-gray-500">
                    {testimonial.username}
                  </p>
                </div>

              </div>

              <p className="mt-6 text-gray-600 leading-7">
                {testimonial.review}
              </p>

              <div className="mt-6 flex items-center justify-between">

                <div className="text-yellow-500">
                  {"⭐".repeat(testimonial.rating)}
                </div>

                <span className="text-sm text-gray-400">
                  {testimonial.date}
                </span>

              </div>

            </div>
          ))}

        </div>

      </div>
    </section>
  );
}
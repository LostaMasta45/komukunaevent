import { HOME2_COPY } from '@/lib/homepage-data';

export default function Home2ProcessFaq() {
  return (
    <section id="proses" className="border-t border-[#E5DFEE] bg-[#FAF9FC] py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-8">
        {/* Horizontal 4-Step Editorial Stepper */}
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#B83267]">
            {HOME2_COPY.processEyebrow}
          </p>
          <h2 className="mt-2 text-[clamp(1.65rem,4.4vw,2.6rem)] font-extrabold leading-[1.12] tracking-[-0.025em] text-[#14121A]">
            {HOME2_COPY.processHeading}
          </h2>
        </div>

        <ol className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {HOME2_COPY.steps.map((step) => (
            <li
              key={step.num}
              className="flex flex-col rounded-2xl border border-[#E5DFEE] bg-white p-5 shadow-sm"
            >
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#F3EFF7] text-xs font-extrabold text-[#5D2E8E] tabular-nums">
                {step.num}
              </span>
              <h3 className="mt-4 text-base font-bold text-[#14121A]">{step.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-[#5B5568]">{step.desc}</p>
            </li>
          ))}
        </ol>

        {/* Scannable 2x2 FAQ Cards (Direct Readability, Zero Click Friction) */}
        <div className="mt-16 border-t border-[#E5DFEE] pt-14 sm:mt-20 sm:pt-16">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#5D2E8E]">
              {HOME2_COPY.faqEyebrow}
            </p>
            <h2 className="mt-2 text-[clamp(1.5rem,4vw,2.35rem)] font-extrabold leading-[1.15] tracking-[-0.025em] text-[#14121A]">
              {HOME2_COPY.faqHeading}
            </h2>
          </div>

          <div className="mt-8 grid gap-4 md:grid-cols-2">
            {HOME2_COPY.faqs.map((item) => (
              <div
                key={item.q}
                className="rounded-2xl border border-[#E5DFEE] bg-white p-6"
              >
                <h3 className="text-base font-bold text-[#14121A]">{item.q}</h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#5B5568]">{item.a}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

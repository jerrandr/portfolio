import { about, services } from "@/data/portfolio";

export default function Focus() {
  return (
    <section aria-labelledby="focus-title" className="bg-[#0A0A0A] text-white">
      <div className="mx-auto max-w-[1280px] px-5 py-16 sm:px-8 lg:px-12 lg:py-20">
        <div className="grid gap-10 lg:grid-cols-[250px_1fr] lg:gap-16">
          <div>
            <p className="font-mono text-[11px] font-bold uppercase tracking-[0.18em] text-[#FF6B00]">01 / Focus</p>
            <h2 id="focus-title" className="mt-4 font-montserrat text-[34px] font-black leading-none tracking-[-0.04em]">What I build.</h2>
          </div>
          <div className="grid gap-px overflow-hidden rounded-[12px] border border-white/10 bg-white/10 md:grid-cols-3">
            {services.map((service, index) => (
              <article key={service.id} className="min-h-[220px] bg-[#0A0A0A] p-6 sm:p-8">
                <div className="flex items-center justify-between">
                  <span className="flex size-11 items-center justify-center rounded-[6px] bg-[#FF6B00] font-mono text-[12px] font-black text-[#0A0A0A]">
                    {service.glyph}
                  </span>
                  <span className="font-mono text-[10px] text-white/40">{String(index + 1).padStart(2, "0")}</span>
                </div>
                <h3 className="mt-8 font-montserrat text-[16px] font-black leading-[1.2] tracking-[0.04em]">{service.title}</h3>
                <p className="mt-3 text-[13px] leading-[1.7] text-white/60">{service.text}</p>
              </article>
            ))}
          </div>
        </div>
        <p className="mt-10 max-w-[850px] border-t border-white/10 pt-7 text-[14px] leading-[1.8] text-white/70">
          {about.paragraphs[0]} {about.paragraphs[1]}
        </p>
      </div>
    </section>
  );
}

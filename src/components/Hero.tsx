import { site, socials } from "@/data/portfolio";

export default function Hero() {
  return (
    <section aria-label="Introduction" className="relative min-h-[680px] overflow-hidden border-b border-[#E5E5E5] bg-white pt-[64px] lg:min-h-[780px] lg:pt-[76px]">
      <div aria-hidden="true" className="absolute right-[-12%] top-[18%] hidden aspect-square w-[48vw] rounded-full border-[1px] border-[#E5E5E5] lg:block" />
      <div aria-hidden="true" className="absolute right-[-4%] top-[30%] hidden aspect-square w-[31vw] rounded-full border-[1px] border-[#E5E5E5] lg:block" />
      <div className="mx-auto grid min-h-[616px] max-w-[1280px] items-center px-5 pb-12 sm:px-8 lg:min-h-[704px] lg:grid-cols-[minmax(0,1.45fr)_minmax(320px,.55fr)] lg:px-12">
        <div className="hero-enter relative z-10 max-w-[820px]">
          <p className="mb-6 flex items-center gap-3 font-mono text-[11px] font-bold uppercase tracking-[0.18em] text-[#777777]">
            <span className="size-2 bg-[#FF6B00]" />
            Hello, I&apos;m a developer
          </p>
          <h1 id="hero-title" className="font-montserrat text-[clamp(48px,12vw,96px)] font-black leading-[0.86] tracking-[-0.065em] text-[#0A0A0A]">
            {site.name.split(" ")[0]}
            <br />
            <span className="text-[#FF6B00]">{site.name.split(" ").slice(1).join(" ")}</span>
          </h1>
          <p className="mt-7 max-w-[680px] font-montserrat text-[18px] font-bold leading-[1.35] text-[#0A0A0A] sm:text-[24px]">
            {site.role}
          </p>
          <p className="mt-4 max-w-[610px] text-[15px] leading-[1.75] text-[#777777] sm:text-[16px]">
            {site.description}
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href="#portfolio" className="rounded-[8px] bg-[#0A0A0A] px-6 py-4 font-montserrat text-[12px] font-black uppercase tracking-[0.08em] text-white transition-transform duration-200 hover:-translate-y-1">
              Explore work <span aria-hidden="true" className="ml-2 text-[#FF6B00]">↘</span>
            </a>
            <a href="#contact" className="rounded-[8px] border border-[#0A0A0A] px-6 py-4 font-montserrat text-[12px] font-black uppercase tracking-[0.08em] text-[#0A0A0A] transition-colors duration-200 hover:bg-[#F3F3F3]">
              Contact me
            </a>
          </div>
          <div className="mt-7 flex gap-2">
            {socials.map((social) => (
              <a
                key={social.label}
                href={social.href}
                aria-label={social.label}
                className="flex size-10 items-center justify-center rounded-[6px] border border-[#E5E5E5] font-mono text-[11px] font-bold text-[#0A0A0A] transition-colors duration-200 hover:border-[#FF6B00] hover:bg-[#FF6B00]"
              >
                {social.shortLabel}
              </a>
            ))}
          </div>
        </div>

        <aside className="hero-enter-delay relative mt-12 hidden border-l border-[#E5E5E5] pl-10 lg:block">
          <p className="font-mono text-[11px] font-bold uppercase tracking-[0.18em] text-[#777777]">Engineering focus</p>
          <ol className="mt-6">
            {site.focusAreas.map((area, index) => (
              <li key={area} className="flex items-start gap-4 border-t border-[#E5E5E5] py-5">
                <span className="font-mono text-[11px] text-[#FF6B00]">{String(index + 1).padStart(2, "0")}</span>
                <span className="font-montserrat text-[13px] font-bold uppercase tracking-[0.08em] text-[#0A0A0A]">{area}</span>
              </li>
            ))}
          </ol>
          <p className="mt-4 font-mono text-[10px] uppercase tracking-[0.12em] text-[#777777]">{site.location} / Remote</p>
        </aside>
      </div>
    </section>
  );
}

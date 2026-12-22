import { site, socials } from "@/data/portfolio";

const pct = (n: number, d: number) => `${(n / d) * 100}%`;
/** Scale design-space values with the desktop hero frame. */
const u = (n: number) => `calc(var(--u) * ${n})`;

const W = 1920;
const H = 1022;
const box = (x: number, y: number, w: number, h: number) => ({
  left: pct(x, W),
  top: pct(y, H),
  width: pct(w, W),
  height: pct(h, H),
});

const button =
  "inline-flex items-center justify-center border-x-2 border-current px-4 py-2 font-montserrat text-[12px] font-bold tracking-[1px] text-black transition-opacity hover:opacity-70 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-current lg:text-[14px]";

export default function Hero() {
  return (
    <section aria-label="Introduction">
      <div className="hidden overflow-hidden bg-hero lg:block">
        <div className="relative mx-auto aspect-[1920/1022] w-full max-w-[1920px]">
          <div
            aria-hidden
            className="absolute bg-black"
            style={{ ...box(900, -175, 1150, 1370), transform: "rotate(10deg)" }}
          />

          <a
            href="#top"
            aria-label="Back to top"
            className="absolute flex items-center justify-center border-2 border-black font-montserrat text-[22px] font-bold text-black"
            style={{ ...box(272, 72, 60, 50), fontSize: u(22) }}
          >
            JR
          </a>

          <div className="absolute text-black" style={box(270, 286, 570, 450)}>
            <p className="font-raleway font-bold leading-[normal]" style={{ fontSize: u(38) }}>
              Hi, I&apos;m
            </p>
            <h1
              id="hero-title"
              className="mt-[12px] font-raleway font-bold leading-[1.05]"
              style={{ fontSize: u(54) }}
            >
              {site.name}
            </h1>
            <p
              className="mt-[14px] font-raleway font-extrabold leading-[normal] text-[#2b6470]"
              style={{ fontSize: u(23) }}
            >
              {site.role}
            </p>
            <p className="mt-[15px] max-w-[520px] font-open-sans leading-[1.5] text-[#163f4b]" style={{ fontSize: u(16) }}>
              {site.description}
            </p>
            <div className="mt-[24px] flex gap-6">
              <a href="#portfolio" className={button}>VIEW PROJECTS</a>
              <a href="#contact" className={button}>CONTACT ME</a>
            </div>
            <div className="mt-[23px] flex gap-3">
              {socials.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  aria-label={social.label}
                  className="flex size-[40px] items-center justify-center bg-chip font-montserrat text-[13px] font-bold shadow-[0_4px_4px_0_#0a2c3840] transition-transform hover:-translate-y-0.5"
                >
                  {social.shortLabel}
                </a>
              ))}
            </div>
          </div>

          <div
            aria-hidden="true"
            className="absolute flex flex-col justify-center border border-white/15 bg-[#14505f] px-[5%] text-white shadow-[0_20px_60px_#0a2c3840]"
            style={box(1040, 180, 570, 660)}
          >
            <p className="font-montserrat text-[12px] font-bold tracking-[4px] text-[#8fc7bd]" style={{ fontSize: u(14) }}>
              ENGINEERING FOCUS
            </p>
            <div className="mt-[35px] space-y-[24px]">
              {site.focusAreas.map((label, index) => (
                <div key={label} className="flex items-center gap-5 border-b border-white/20 pb-5">
                  <span className="font-montserrat text-[13px] text-[#8fc7bd]" style={{ fontSize: u(15) }}>{String(index + 1).padStart(2, "0")}</span>
                  <span className="font-montserrat text-[15px] font-semibold tracking-[2px]" style={{ fontSize: u(18) }}>
                    {label}
                  </span>
                </div>
              ))}
            </div>
            <p className="mt-[35px] font-open-sans text-[13px] text-[#a9d3cc]" style={{ fontSize: u(15) }}>
              {site.location} · Software development
            </p>
          </div>
        </div>
      </div>

      <div className="bg-black lg:hidden">
        <div className="relative mx-auto aspect-[375/771] w-full max-w-[520px] overflow-hidden bg-black px-[9.87%] pt-[19%] text-white">
          <div
            aria-hidden="true"
            className="absolute right-[-18%] top-[13%] h-[43%] w-[100%] border border-white/15 bg-[#14505f] p-[7%] shadow-2xl"
            style={{ transform: "rotate(-7deg)" }}
          >
            <div className="space-y-5" style={{ transform: "rotate(7deg)" }}>
              <p className="font-montserrat text-[10px] font-bold tracking-[3px] text-[#8fc7bd]">ENGINEERING FOCUS</p>
              {site.focusAreas.map((area, index) => (
                <p key={area} className={`${index < site.focusAreas.length - 1 ? "border-b border-white/20 pb-3" : ""} font-montserrat text-[12px] font-semibold tracking-[1.5px]`}>
                  {area.toUpperCase()}
                </p>
              ))}
            </div>
          </div>

          <div className="absolute inset-x-0 bottom-0 h-[34%] bg-hero" style={{ clipPath: "polygon(0 16%, 100% 0, 100% 100%, 0 100%)" }} />
          <div className="absolute bottom-[5%] left-[9.87%] right-[8%] text-black">
            <span className="font-raleway text-[18px] font-bold leading-[normal]">Hi, I&apos;m</span>
            <h1 id="hero-title-mobile" className="font-raleway text-[clamp(22px,7vw,32px)] font-bold leading-[1.05]">
              {site.name}
            </h1>
            <p className="mt-1 font-raleway text-[11px] font-extrabold leading-[normal] text-[#285c68]">{site.role}</p>
            <div className="mt-3 flex gap-4">
              <a href="#portfolio" className="border-x-2 border-black px-2 py-1 font-montserrat text-[10px] font-bold tracking-[.5px]">PROJECTS</a>
              <a href="#contact" className="border-x-2 border-black px-2 py-1 font-montserrat text-[10px] font-bold tracking-[.5px]">CONTACT</a>
            </div>
            <div className="mt-3 flex gap-2">
              {socials.map((social) => (
                <a key={social.label} href={social.href} aria-label={social.label} className="flex size-[26px] items-center justify-center bg-chip font-montserrat text-[9px] font-bold">
                  {social.shortLabel}
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

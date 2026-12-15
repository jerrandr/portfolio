import Image from "next/image";
import { site, socials } from "@/lib/content";

const pct = (n: number, d: number) => `${(n / d) * 100}%`;
/** n design pixels of the 1920 frame */
const u = (n: number) => `calc(var(--u) * ${n})`;

/* Desktop frame is 1920 × 1022 */
const W = 1920;
const H = 1022;
const box = (x: number, y: number, w: number, h: number) => ({
  left: pct(x, W),
  top: pct(y, H),
  width: pct(w, W),
  height: pct(h, H),
});

const chips = [
  { ...socials.mail, x: 271, icon: "/assets/social/mail.svg", iw: 37, ih: 36 },
  { ...socials.github, x: 363, icon: "/assets/social/github.svg", iw: 35, ih: 34 },
  { ...socials.linkedin, x: 455, icon: "/assets/social/linkedin.svg", iw: 38, ih: 38 },
];

export default function Hero() {
  return (
    <section aria-label="Introduction">
      {/* ───────── Desktop ───────── */}
      <div className="hidden overflow-hidden bg-hero lg:block">
        <div className="relative mx-auto aspect-[1920/1022] w-full max-w-[1920px]">
          {/* Black diagonal */}
          <div
            aria-hidden
            className="absolute flex items-center justify-center"
            style={box(752.77, -192, 2007.43, 1657.129)}
          >
            <div
              className="relative flex-none"
              style={{
                width: pct(1802.297, 2007.43),
                height: pct(1373.99, 1657.129),
                transform: "rotate(9.67deg)",
              }}
            >
              <Image src="/assets/hero/diagonal.svg" alt="" fill className="object-fill" />
            </div>
          </div>

          {/* Portrait */}
          <div className="absolute" style={box(860, 145, 783, 877)}>
            <Image
              src="/assets/hero/photo.png"
              alt="Portrait of Tomasz Gajda"
              fill
              priority
              sizes="(min-width: 1024px) 41vw, 0px"
              className="object-cover"
            />
          </div>
          <p
            className="absolute text-justify font-roboto leading-[normal] text-black"
            style={{ ...box(1191, 956, 136, 60), fontSize: u(15) }}
          >
            this is not my photo, but I dearly hope to get one just like this
          </p>

          {/* Logo */}
          <a href="#top" aria-label="Back to top" className="absolute block" style={box(272, 72, 59.666, 50)}>
            <Image src="/assets/brand/logo.svg" alt="" fill className="object-contain" priority />
          </a>

          {/* Copy */}
          <div
            className="absolute flex items-end justify-center font-raleway font-bold leading-[normal] text-black"
            style={{ ...box(256, 351, 171, 58), fontSize: u(40) }}
          >
            Hi, I am
          </div>
          <h1
            className="absolute text-center font-raleway font-bold leading-[normal] text-black"
            style={{ ...box(271, 463, 532, 105), fontSize: u(80) }}
          >
            {site.name}
          </h1>
          <p
            className="absolute text-center font-raleway font-extrabold leading-[normal] text-[#909090]"
            style={{ ...box(271, 560, 426, 40), fontSize: u(25) }}
          >
            {site.role}
          </p>

          {/* Social chips */}
          {chips.map((c) => (
            <a
              key={c.label}
              href={c.href}
              aria-label={c.label}
              className="absolute flex items-center justify-center bg-chip shadow-[0_4px_4px_0_#00000040] transition-transform hover:-translate-y-0.5"
              style={box(c.x, 726, 61, 56)}
            >
              <Image
                src={c.icon}
                alt=""
                width={c.iw}
                height={c.ih}
                style={{ width: u(c.iw), height: u(c.ih) }}
              />
            </a>
          ))}
        </div>
      </div>

      {/* ───────── Mobile (375 × 771 frame) ───────── */}
      <div className="bg-black lg:hidden">
        <div className="relative mx-auto aspect-[375/771] w-full max-w-[520px] overflow-hidden bg-black">
          {/* grey wedge behind the portrait */}
          <div
            aria-hidden
            className="absolute inset-0 bg-hero"
            style={{ clipPath: "polygon(0 80.2%, 100% 70.1%, 100% 100%, 0 100%)" }}
          />
          <div className="absolute" style={{ top: "9.73%", right: "-60.27%", bottom: 0, left: "-5.87%" }}>
            <Image
              src="/assets/hero/photo.png"
              alt="Portrait of Tomasz Gajda"
              fill
              priority
              sizes="(max-width: 1023px) 160vw, 0px"
              className="object-cover"
            />
          </div>
          {/* translucent wedge over the portrait */}
          <div
            aria-hidden
            className="absolute inset-0 bg-[#0000008f]"
            style={{ clipPath: "polygon(0 80.2%, 100% 70.1%, 100% 100%, 0 100%)" }}
          />

          <div className="absolute flex flex-col text-white" style={{ left: "9.87%", top: "84.05%" }}>
            <span className="font-raleway text-[20px] font-bold leading-[normal]">Hi, I am</span>
            <h1 className="font-raleway text-[35px] font-bold leading-[normal]">{site.name}</h1>
            <p className="font-raleway text-[12px] font-extrabold leading-[normal]">{site.role}</p>
          </div>

          {[
            { ...socials.mail, icon: "/assets/social/m-mail.svg", left: "84.8%", top: "76.78%", w: 26, h: 25 },
            { ...socials.github, icon: "/assets/social/m-github.svg", left: "84.53%", top: "83.79%", w: 26, h: 25 },
            { ...socials.linkedin, icon: "/assets/social/m-linkedin.svg", left: "84.8%", top: "90.79%", w: 25, h: 25 },
          ].map((s) => (
            <a
              key={s.label}
              href={s.href}
              aria-label={s.label}
              className="absolute block"
              style={{ left: s.left, top: s.top }}
            >
              <Image src={s.icon} alt="" width={s.w} height={s.h} />
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

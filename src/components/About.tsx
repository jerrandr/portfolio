import Image from "next/image";
import type { CSSProperties } from "react";
import BracketLink from "./BracketLink";
import SectionHeader from "./SectionHeader";
import Separator from "./Separator";
import { about, services, skillGroups, type Skill } from "@/lib/content";

type Vars = CSSProperties & Record<`--${string}`, string>;

function Service({ s }: { s: (typeof services)[number] }) {
  const vars: Vars = {
    "--il": `${s.icon.left}px`,
    "--it": `${s.icon.top}px`,
    "--iw": `${s.icon.w}px`,
    "--ih": `${s.icon.h}px`,
    "--tl": `${s.titleLeft}px`,
    "--xl": `${s.textLeft}px`,
    "--xw": `${s.textWidth}px`,
    "--xt": `${s.textTop}px`,
  };
  return (
    <article className="relative" style={vars}>
      {/* faint watermark icon sitting behind the title */}
      <div
        aria-hidden
        className="absolute left-0 top-[14px] h-[43px] w-[51px] lg:left-[var(--il)] lg:top-[var(--it)] lg:h-[var(--ih)] lg:w-[var(--iw)]"
      >
        <Image
          src={s.icon.src}
          alt=""
          fill
          sizes="80px"
          className="object-contain opacity-10 mix-blend-luminosity"
        />
      </div>
      <h3 className="relative ml-[34px] flex h-[74px] w-[172px] items-center justify-center font-montserrat text-[17px] font-bold tracking-[3.15px] text-black lg:ml-[var(--tl)] lg:w-[277px] lg:text-[22px] lg:tracking-[4.08px]">
        {s.title}
      </h3>
      <p className="relative ml-[40px] mt-0 w-[246px] max-w-full text-justify font-open-sans text-[13px] font-light leading-[normal] text-black lg:ml-[var(--xl)] lg:mt-[var(--xt)] lg:w-[var(--xw)] lg:text-[14px]">
        {s.text}
      </p>
    </article>
  );
}

function SkillIcon({ skill }: { skill: Skill }) {
  if (skill.kind === "mongo") {
    // The MongoDB leaf is exported from Figma as three layered vectors (42 × 86).
    return (
      <div className="relative h-[86px] w-[42px]" aria-hidden>
        <Image src="/assets/skills/mongo-leaf.svg" alt="" fill className="object-fill" />
        <div className="absolute" style={{ left: "46.17%", top: "84.77%", width: "12.42%", height: "28.34%" }}>
          <Image src="/assets/skills/mongo-stem.svg" alt="" fill className="object-fill" />
        </div>
        <div className="absolute" style={{ left: "49.5%", top: "0.59%", width: "50.5%", height: "97.92%" }}>
          <Image src="/assets/skills/mongo-shine.svg" alt="" fill className="object-fill" />
        </div>
      </div>
    );
  }
  if (skill.kind === "round") {
    return (
      <div className="relative overflow-hidden rounded-full" style={{ width: skill.w, height: skill.h }} aria-hidden>
        <div className="absolute" style={{ height: "114.81%", width: "115.38%", left: "-5.77%", top: "-5.56%" }}>
          <Image src={skill.src} alt="" fill sizes="120px" className="object-cover" />
        </div>
      </div>
    );
  }
  return <Image src={skill.src} alt="" width={skill.w} height={skill.h} aria-hidden />;
}

export default function About() {
  return (
    <section
      id="about"
      aria-labelledby="about-title"
      className="bg-white bg-[radial-gradient(closest-side,rgba(26,21,21,0),rgba(1,1,1,0.16))]"
    >
      <div className="mx-auto flex max-w-[1920px] flex-col items-center px-6 pb-[100px] pt-[74px] lg:pb-[160px] lg:pt-[142px]">
        <SectionHeader id="about-title" className="w-[210px] lg:w-[404px]">
          ABOUT ME
        </SectionHeader>

        <div className="mt-[38px] w-full max-w-[265px] space-y-4 text-justify font-open-sans text-[12px] font-light leading-[normal] text-black lg:mt-[71px] lg:max-w-[763px] lg:space-y-0 lg:text-center lg:text-[15px] lg:font-normal lg:leading-[1.387] lg:text-[#050505]">
          {about.paragraphs.map((p) => (
            <p key={p.slice(0, 12)} className="lg:inline">
              {p}{" "}
            </p>
          ))}
        </div>

        <BracketLink
          href={about.cta.href}
          className="mt-[30px] h-[40px] w-[148px] font-montserrat text-[13px] font-bold tracking-[1.3px] text-black lg:mt-[67px] lg:h-[32px] lg:w-[139px] lg:border-x-2 lg:text-[15px] lg:font-semibold lg:tracking-normal"
        >
          {about.cta.label}
        </BracketLink>

        <Separator className="mt-[66px] lg:mt-[85px]" />

        {/* Services */}
        <div className="mt-[61px] grid w-full max-w-[290px] gap-y-[23px] lg:mt-[108px] lg:max-w-[1066px] lg:grid-cols-[516px_483px] lg:justify-between lg:gap-x-[67px] lg:gap-y-[14px]">
          {services.map((s, i) => (
            <div key={s.id} className={i === 2 ? "lg:col-span-2 lg:ml-[294px]" : ""}>
              <Service s={s} />
            </div>
          ))}
        </div>

        <Separator className="mt-[61px] lg:mt-[80px]" />

        {/* Skills */}
        <SectionHeader
          id="skills"
          frame="/assets/skills/header-frame.svg"
          className="mt-[100px] w-[161px] lg:mt-[120px] lg:w-[404px]"
        >
          SKILLS
        </SectionHeader>

        <div className="mt-[47px] w-full max-w-[1004px] lg:mt-[79px]">
          {skillGroups.map((group, gi) => (
            <div key={group.title} className={gi === 0 ? "" : "mt-[72px] lg:mt-[100px]"}>
              <h3 className="font-montserrat text-[24px] font-bold tracking-[5.56px] text-black lg:pl-[67px] lg:text-[30px]">
                {group.title}
              </h3>
              <ul className="mt-[40px] grid grid-cols-2 gap-x-4 gap-y-[56px] lg:mt-[56px] lg:grid-cols-4 lg:gap-y-[64px]">
                {group.items.map((skill) => (
                  <li key={skill.label} className="flex flex-col items-center">
                    <div className="flex h-[100px] items-start justify-center">
                      <SkillIcon skill={skill} />
                    </div>
                    <span className="mt-[17px] text-center font-montserrat text-[15px] font-normal tracking-[2px] text-black lg:text-[24px] lg:tracking-[3.25px]">
                      {skill.label}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

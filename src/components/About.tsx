import Image from "next/image";
import profilePhoto from "../../JerryImage.jpg";
import BracketLink from "./BracketLink";
import SectionHeader from "./SectionHeader";
import Separator from "./Separator";
import { about, services, skillGroups } from "@/data/portfolio";

function Service({ s }: { s: (typeof services)[number] }) {
  return (
    <article className="border-t border-[#E5E5E5] py-6">
      <div className="flex items-center gap-4">
        <span aria-hidden="true" className="flex size-12 shrink-0 items-center justify-center rounded-[6px] bg-[#FF6B00] font-mono text-[11px] font-black text-[#0A0A0A]">
          {s.glyph}
        </span>
        <h3 className="font-montserrat text-[15px] font-black tracking-[0.04em] text-[#0A0A0A]">
          {s.title}
        </h3>
      </div>
      <p className="mt-3 text-[13px] leading-[1.7] text-[#777777]">
        {s.text}
      </p>
    </article>
  );
}

export default function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="bg-white">
      <div className="mx-auto max-w-[1280px] px-5 py-20 sm:px-8 lg:px-12 lg:py-28">
        <SectionHeader id="about-title" className="max-w-[500px]">About me</SectionHeader>

        <div className="mt-12 grid items-start gap-10 lg:grid-cols-[320px_1fr] lg:gap-16">
          <div className="relative aspect-[4/5] w-full max-w-[320px] overflow-hidden rounded-[12px] bg-[#F3F3F3]">
            <div aria-hidden="true" className="absolute right-0 top-0 z-10 h-16 w-16 border-r-[16px] border-t-[16px] border-[#FF6B00]" />
            <Image
              src={profilePhoto}
              alt="Portrait of Jerry"
              fill
              sizes="(min-width: 1024px) 320px, (min-width: 640px) 320px, 100vw"
              className="object-cover"
            />
          </div>
          <div>
            <p className="font-mono text-[11px] font-bold uppercase tracking-[0.18em] text-[#777777]">Based in Madagascar / Working globally</p>
            <div className="mt-6 space-y-5 text-[16px] leading-[1.85] text-[#777777]">
            {about.paragraphs.map((p) => (
              <p key={p.slice(0, 12)}>{p}</p>
            ))}
            </div>
            <BracketLink href={about.cta.href} className="mt-8 border-[#0A0A0A] bg-[#0A0A0A] text-white hover:bg-[#FF6B00] hover:text-[#0A0A0A]">
              {about.cta.label} <span aria-hidden="true">↘</span>
            </BracketLink>
          </div>
        </div>

        <div className="mt-16 grid gap-5 md:grid-cols-3">
          {services.map((s) => (
            <div key={s.id}>
              <Service s={s} />
            </div>
          ))}
        </div>

        <Separator className="mt-16" />

        {/* Skills */}
        <div id="skills" className="scroll-mt-24 pt-20">
          <SectionHeader className="max-w-[500px]">Skills</SectionHeader>

          <div className="mt-12">
          {skillGroups.map((group, gi) => (
            <div key={group.title} className={gi === 0 ? "border-t border-[#E5E5E5]" : "mt-10 border-t border-[#E5E5E5]"}>
              <div className="grid gap-6 py-8 lg:grid-cols-[240px_1fr]">
                <h3 className="font-mono text-[11px] font-bold uppercase tracking-[0.18em] text-[#777777]">{group.title}</h3>
                <ul className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-4">
                {group.items.map((skill) => (
                  <li key={skill.label} className="flex min-h-20 flex-col justify-between rounded-[10px] border border-[#E5E5E5] bg-[#F3F3F3] p-4 transition-colors duration-200 hover:border-[#FF6B00]">
                    <span aria-hidden="true" className="font-mono text-[10px] font-bold text-[#FF6B00]">
                      {skill.glyph}
                    </span>
                    <span className="mt-4 font-montserrat text-[12px] font-bold text-[#0A0A0A]">
                      {skill.label}
                    </span>
                  </li>
                ))}
                </ul>
              </div>
            </div>
          ))}
          </div>
        </div>
      </div>
    </section>
  );
}

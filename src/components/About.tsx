import Image from "next/image";
import profilePhoto from "../../JerryImage.jpg";
import BracketLink from "./BracketLink";
import SectionHeader from "./SectionHeader";
import Separator from "./Separator";
import { about, services, skillGroups } from "@/data/portfolio";

function Service({ s }: { s: (typeof services)[number] }) {
  return (
    <article className="relative">
      <div className="flex items-center gap-5">
        <span aria-hidden="true" className="flex size-[52px] shrink-0 items-center justify-center bg-[#ffc857] font-montserrat text-[14px] font-bold text-black lg:size-[64px]">
          {s.glyph}
        </span>
        <h3 className="font-montserrat text-[17px] font-bold tracking-[2px] text-black lg:text-[20px] lg:tracking-[3px]">
          {s.title}
        </h3>
      </div>
      <p className="ml-[72px] mt-3 max-w-[431px] text-justify font-open-sans text-[13px] font-light leading-[1.5] text-black lg:ml-[84px] lg:text-[14px]">
        {s.text}
      </p>
    </article>
  );
}

export default function About() {
  return (
    <section
      id="about"
      aria-labelledby="about-title"
      className="bg-white bg-[radial-gradient(closest-side,rgba(15,61,76,0),rgba(15,61,76,0.16))]"
    >
      <div className="mx-auto flex max-w-[1920px] flex-col items-center px-6 pb-[100px] pt-[74px] lg:pb-[160px] lg:pt-[142px]">
        <SectionHeader id="about-title" className="w-[210px] lg:w-[404px]">
          ABOUT ME
        </SectionHeader>

        <div className="mt-[38px] flex w-full max-w-[1080px] flex-col items-center gap-6 lg:mt-[71px] lg:flex-row lg:gap-[67px]">
          <div className="relative aspect-[4/5] w-[168px] shrink-0 overflow-hidden border-4 border-coral shadow-[0_0_20px_rgba(255,122,89,0.45)] lg:w-[220px]">
            <Image
              src={profilePhoto}
              alt="Portrait of Jerry"
              fill
              sizes="(min-width: 1024px) 220px, 168px"
              className="object-cover"
            />
          </div>
          <div className="w-full max-w-[265px] space-y-4 text-justify font-open-sans text-[12px] font-light leading-[normal] text-black lg:max-w-[763px] lg:space-y-0 lg:text-center lg:text-[15px] lg:font-normal lg:leading-[1.387] lg:text-[#0a2c38]">
            {about.paragraphs.map((p) => (
              <p key={p.slice(0, 12)} className="lg:inline">
                {p}{" "}
              </p>
            ))}
          </div>
        </div>

        <BracketLink
          href={about.cta.href}
          className="mt-[30px] h-[40px] w-[148px] font-montserrat text-[13px] font-bold tracking-[1.3px] text-black lg:mt-[67px] lg:h-[32px] lg:w-[139px] lg:border-x-2 lg:text-[15px] lg:font-semibold lg:tracking-normal"
        >
          {about.cta.label}
        </BracketLink>

        <Separator className="mt-[66px] lg:mt-[85px]" />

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
          className="mt-[100px] w-[161px] lg:mt-[120px] lg:w-[404px]"
        >
          SKILLS
        </SectionHeader>

        <div className="mt-[47px] w-full max-w-[1004px] lg:mt-[79px]">
          {skillGroups.map((group, gi) => (
            <div key={group.title} className={gi === 0 ? "" : "mt-[72px] lg:mt-[100px]"}>
              <h3 className="font-montserrat text-[18px] font-bold tracking-[3px] text-black lg:pl-[67px] lg:text-[25px] lg:tracking-[5px]">
                {group.title}
              </h3>
              <ul className="mt-[32px] grid grid-cols-2 gap-x-4 gap-y-[28px] sm:grid-cols-3 lg:mt-[48px] lg:grid-cols-4 lg:gap-y-[48px]">
                {group.items.map((skill) => (
                  <li key={skill.label} className="flex flex-col items-center">
                    <div aria-hidden="true" className="flex h-[72px] w-[92px] items-center justify-center border border-[#9fcfc4] font-montserrat text-[17px] font-bold text-[#2b5560]">
                      {skill.glyph}
                    </div>
                    <span className="mt-[12px] text-center font-montserrat text-[12px] font-semibold tracking-[.5px] text-black lg:text-[16px] lg:tracking-[1px]">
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

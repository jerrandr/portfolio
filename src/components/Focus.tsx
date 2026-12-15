import BracketLink from "./BracketLink";
import { about, services, site } from "@/data/portfolio";

export default function Focus() {
  return (
    <section aria-labelledby="focus-title" className="relative overflow-hidden bg-itb text-white">
      <div aria-hidden="true" className="absolute -right-[8%] top-[-20%] size-[460px] rotate-12 border border-white/10 lg:size-[680px]" />
      <div aria-hidden="true" className="absolute -right-[3%] top-[10%] size-[320px] -rotate-12 border border-white/10 lg:size-[500px]" />
      <div className="relative mx-auto flex max-w-[1920px] flex-col items-center px-6 pb-[69px] pt-[41px] lg:items-start lg:px-[calc(var(--u)*102)] lg:pb-[70px] lg:pt-[49px]">
        <h2
          id="focus-title"
          className="flex h-[63px] items-center font-montserrat text-[25px] font-bold tracking-[4.63px] lg:text-[30px] lg:tracking-[5.56px]"
        >
          ENGINEERING FOCUS
        </h2>
        <p className="mt-[18px] w-full max-w-[284px] text-justify font-open-sans text-[15px] leading-[1.5] lg:mt-0 lg:max-w-[880px]">
          {about.paragraphs[0]} {about.paragraphs[1]}
        </p>
        <ul className="mt-7 flex max-w-[800px] flex-wrap justify-center gap-2 lg:justify-start">
          {site.focusAreas.map((item) => (
            <li key={item} className="border border-white/25 px-3 py-2 font-montserrat text-[10px] font-semibold tracking-[1px] lg:text-[12px]">
              {item}
            </li>
          ))}
        </ul>
        <BracketLink
          href={about.cta.href}
          className="mt-[32px] h-[32px] w-[170px] self-center font-montserrat text-[13px] font-semibold text-white lg:self-start lg:text-[15px]"
        >
          EXPLORE PROJECTS
        </BracketLink>
        <div aria-hidden="true" className="absolute right-[8%] top-[27%] hidden w-[240px] flex-col gap-5 border-l border-white/20 pl-5 font-montserrat text-[12px] tracking-[2px] text-white/60 lg:flex">
          {services.map((service) => <span key={service.id}>{service.glyph} &nbsp; {service.title}</span>)}
        </div>
      </div>
    </section>
  );
}

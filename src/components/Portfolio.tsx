"use client";

import { useState } from "react";
import BracketLink from "./BracketLink";
import SectionHeader from "./SectionHeader";
import { filters, projects, projectsFooter, type ProjectCategory } from "@/data/portfolio";

export default function Portfolio() {
  const [filter, setFilter] = useState<"all" | ProjectCategory>("all");
  const activeIndex = filters.findIndex((f) => f.id === filter);
  const visibleProjects = projects.filter((project) => filter === "all" || project.category === filter);

  return (
    <section id="portfolio" aria-labelledby="portfolio-title" className="bg-ink text-white">
      <div className="relative flex h-[194px] items-center justify-center overflow-hidden lg:h-[321px]">
        <div aria-hidden="true" className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_120%,#1d6b73_0%,#0f3d4c_68%)]" />
        <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-px bg-white/10" />
        <SectionHeader id="portfolio-title" className="relative w-[210px] !text-white lg:w-[482px]">
          PROJECTS
        </SectionHeader>
      </div>

      <div className="mx-auto mt-[17px] w-[min(94%,760px)] lg:mt-[32px]" role="tablist" aria-label="Filter projects">
        <div className="grid grid-cols-4">
          {filters.map((f) => (
            <button
              key={f.id}
              type="button"
              role="tab"
              aria-selected={filter === f.id}
              onClick={() => setFilter(f.id)}
              className={`h-[48px] px-1 font-montserrat text-[9px] font-semibold transition-colors sm:text-[11px] lg:h-[48px] lg:text-[13px] ${
                filter === f.id ? "text-[#ecf8f4]" : "text-muted hover:text-[#ecf8f4]"
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>
        <div className="relative h-[2px] bg-muted">
          <div
            className="absolute inset-y-0 w-1/4 bg-[#ecf8f4] transition-transform duration-300"
            style={{ transform: `translateX(${activeIndex * 100}%)` }}
          />
        </div>
      </div>

      <ul className="mt-[40px] grid grid-cols-1 lg:mt-[32px] lg:grid-cols-3">
        {visibleProjects.map((project, index) => (
          <li key={project.id} className="relative min-h-[310px] overflow-hidden border-b border-white/10 bg-[#11485a] p-7 sm:p-10 lg:min-h-[400px] lg:p-11">
            <div
              aria-hidden="true"
              className={`absolute inset-0 opacity-60 ${
                index % 3 === 0
                  ? "bg-[radial-gradient(ellipse_at_85%_15%,#b4533f_0%,transparent_58%)]"
                  : index % 3 === 1
                    ? "bg-[linear-gradient(135deg,#1d6b73_0%,#0f3d4c_68%)]"
                    : "bg-[radial-gradient(ellipse_at_15%_85%,#8a6a2c_0%,transparent_60%)]"
              }`}
            />
            <div className="relative flex h-full flex-col">
              <span aria-hidden="true" className="font-montserrat text-[38px] font-bold tracking-[-2px] text-white/20 lg:text-[50px]">
                {project.mark}
              </span>
              <p className="mt-5 font-montserrat text-[10px] font-semibold italic tracking-[1px] text-[#a9d3cc]">
                {project.categoryLabel} · {project.tagline}
              </p>
              <h3 className="mt-3 break-words font-montserrat text-[22px] font-bold leading-[1.25] tracking-[1px] text-white lg:text-[25px]">
                {project.title}
              </h3>
              <p className="mt-3 max-w-[470px] font-open-sans text-[13px] leading-[1.55] text-[#d5ece6] lg:text-[14px]">
                {project.description}
              </p>
              <ul aria-label={`${project.title} technology stack`} className="mt-5 flex flex-wrap gap-2">
                {project.stack.map((item) => (
                  <li key={item} className="border border-white/20 px-2 py-1 font-montserrat text-[9px] font-semibold tracking-[.5px] text-[#e2f4ee]">
                    {item}
                  </li>
                ))}
              </ul>
              <BracketLink
                href={project.github}
                target="_blank"
                rel="noreferrer"
                className="mt-auto h-[32px] w-[144px] font-montserrat text-[11px] font-semibold tracking-[1px]"
              >
                VIEW ON GITHUB
              </BracketLink>
            </div>
          </li>
        ))}
        {visibleProjects.length === 0 && (
          <li className="col-span-full py-16 text-center font-open-sans text-sm text-muted">
            No projects in this category yet.
          </li>
        )}
      </ul>

      <p className="flex h-[48px] items-center justify-center py-[11px] text-center font-montserrat text-[16px] font-semibold text-[#ecf8f4] lg:text-[20px]">
        {projectsFooter}
      </p>
    </section>
  );
}

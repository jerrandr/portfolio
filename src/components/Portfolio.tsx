"use client";

import { useState } from "react";
import BracketLink from "./BracketLink";
import SectionHeader from "./SectionHeader";
import { filters, projects, projectsFooter, type ProjectCategory } from "@/data/portfolio";

export default function Portfolio() {
  const [filter, setFilter] = useState<"all" | ProjectCategory>("all");
  const visibleProjects = projects.filter((project) => filter === "all" || project.category === filter);

  return (
    <section id="portfolio" aria-labelledby="portfolio-title" className="bg-[#F3F3F3]">
      <div className="mx-auto max-w-[1280px] px-5 py-20 sm:px-8 lg:px-12 lg:py-28">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <SectionHeader id="portfolio-title" className="max-w-[500px]">Projects</SectionHeader>
          <p className="max-w-[390px] text-[14px] leading-[1.7] text-[#777777]">
            A selection of systems, machine-learning, and application projects from my GitHub profile.
          </p>
        </div>

      <div className="mt-10 overflow-x-auto border-b border-[#E5E5E5]" role="tablist" aria-label="Filter projects">
        <div className="flex min-w-[820px] gap-1">
          {filters.map((f) => (
            <button
              key={f.id}
              type="button"
              role="tab"
              aria-selected={filter === f.id}
              onClick={() => setFilter(f.id)}
              className={`relative h-12 px-4 font-mono text-[10px] font-bold uppercase tracking-[0.08em] transition-colors ${
                filter === f.id ? "text-[#0A0A0A]" : "text-[#777777] hover:text-[#0A0A0A]"
              }`}
            >
              {f.label}
              {filter === f.id && <span aria-hidden="true" className="absolute inset-x-3 bottom-[-1px] h-[3px] bg-[#FF6B00]" />}
            </button>
          ))}
        </div>
      </div>

      <ul className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-12">
        {visibleProjects.map((project, index) => (
          <li
            key={project.id}
            className={`group relative min-h-[390px] overflow-hidden rounded-[12px] border border-white/10 bg-[#0A0A0A] p-6 text-white transition-[transform,box-shadow] duration-250 hover:-translate-y-1 hover:shadow-[0_18px_40px_rgba(10,10,10,0.08)] sm:p-8 ${index % 5 === 0 ? "lg:col-span-7" : "lg:col-span-5"}`}
          >
            <div className="flex h-full flex-col">
              <div className="flex items-start justify-between">
                <span aria-hidden="true" className="font-montserrat text-[38px] font-black tracking-[-0.05em] text-[#FF6B00]">
                {project.mark}
                </span>
                <span className="font-mono text-[10px] font-bold uppercase tracking-[0.12em] text-white/50">
                  {String(index + 1).padStart(2, "0")}
                </span>
              </div>
              <p className="mt-8 font-mono text-[10px] font-bold uppercase tracking-[0.12em] text-[#FF6B00]">
                {project.categoryLabel}
              </p>
              <h3 className="mt-3 break-words font-montserrat text-[24px] font-black leading-[1.12] tracking-[-0.03em] text-white">
                {project.title}
              </h3>
              <p className="mt-4 max-w-[520px] text-[14px] leading-[1.7] text-white/65">
                {project.description}
              </p>
              <ul aria-label={`${project.title} technology stack`} className="mt-5 flex flex-wrap gap-2">
                {project.stack.map((item) => (
                  <li key={item} className="rounded-[6px] bg-white/10 px-2 py-1 font-mono text-[9px] font-bold text-white/70">
                    {item}
                  </li>
                ))}
              </ul>
              <BracketLink href={project.github} target="_blank" rel="noreferrer"
                className="mt-auto w-fit border-0 px-0 py-2 text-white hover:text-[#FF6B00]">
                View on GitHub <span aria-hidden="true" className="ml-1">↗</span>
              </BracketLink>
            </div>
          </li>
        ))}
        {visibleProjects.length === 0 && (
          <li className="col-span-full py-16 text-center text-sm text-[#777777]">
            No projects in this category yet.
          </li>
        )}
      </ul>
      <p className="mt-8 text-center font-mono text-[10px] font-bold uppercase tracking-[0.12em] text-[#777777]">{projectsFooter}</p>
      </div>
    </section>
  );
}

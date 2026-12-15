"use client";

import Image from "next/image";
import { useState } from "react";
import BracketLink from "./BracketLink";
import SectionHeader from "./SectionHeader";
import { filters, projects, projectsFooter, type Filter } from "@/lib/content";

const A = "/assets/portfolio/tile-a.png";
const B = "/assets/portfolio/tile-b.png";
const C = "/assets/portfolio/tile-c.png";

/**
 * Desktop grid = 3 × 2 tiles. Mobile shows the three tiles flagged `m`.
 * `flip` mirrors the tile exactly like the rotated duplicates in Figma.
 * order = [mobile, desktop]
 */
type Tile = { id: string; src: string; flip?: boolean; project?: (typeof projects)[number]; order: string; hideOnMobile?: boolean };

const tiles: Tile[] = [
  { id: "a", src: A, order: "order-4 lg:order-1", hideOnMobile: true },
  { id: "eatsome", src: C, project: projects[0], order: "order-1 lg:order-2" },
  { id: "b", src: B, order: "order-5 lg:order-3", hideOnMobile: true },
  { id: "c-flip", src: C, flip: true, order: "order-3 lg:order-4" },
  { id: "b-flip", src: B, flip: true, order: "order-2 lg:order-5" },
  { id: "a-flip", src: A, flip: true, order: "order-6 lg:order-6", hideOnMobile: true },
];

export default function Portfolio() {
  const [filter, setFilter] = useState<Filter>("all");
  const activeIndex = filters.findIndex((f) => f.id === filter);

  return (
    <section id="portfolio" aria-labelledby="portfolio-title" className="bg-ink text-white">
      {/* Header band */}
      <div className="relative flex h-[194px] items-center justify-center overflow-hidden lg:h-[321px]">
        <div
          aria-hidden
          className="absolute inset-0 bg-[url('/assets/portfolio/header.png')] bg-no-repeat [background-position:44.7%_23.18%] [background-size:1920px_1212px] lg:bg-cover lg:[background-position:50%_12.23%]"
        />
        <div aria-hidden className="absolute inset-0 bg-[#00000052]" />
        <SectionHeader id="portfolio-title" className="relative w-[210px] lg:w-[482px]">
          PORTFOLIO
        </SectionHeader>
      </div>

      {/* Filter bar */}
      <div className="mx-auto mt-[17px] w-[337px] max-w-full lg:mt-[32px] lg:w-[587px]" role="tablist" aria-label="Filter projects">
        <div className="grid grid-cols-3">
          {filters.map((f) => (
            <button
              key={f.id}
              type="button"
              role="tab"
              aria-selected={filter === f.id}
              onClick={() => setFilter(f.id)}
              className={`h-[39px] font-montserrat text-[14px] font-semibold transition-colors lg:h-[48px] ${
                filter === f.id ? "text-[#fffbfb]" : "text-muted hover:text-[#fffbfb]"
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>
        <div className="relative h-[2px] bg-muted">
          <div
            className="absolute inset-y-0 w-1/3 bg-[#fffbfb] transition-transform duration-300"
            style={{ transform: `translateX(${activeIndex * 100}%)` }}
          />
        </div>
      </div>

      {/* Grid */}
      <ul className="mt-[40px] grid grid-cols-1 lg:mt-[32px] lg:grid-cols-3">
        {tiles.map((t) => {
          const show = t.project && (filter === "all" || t.project.tags.includes(filter));
          return (
            <li
              key={t.id}
              className={`relative aspect-[382/209] overflow-hidden lg:aspect-[640/400] ${t.order} ${
                t.hideOnMobile ? "hidden lg:block" : ""
              }`}
            >
              <Image
                src={t.src}
                alt=""
                fill
                sizes="(min-width: 1024px) 34vw, 100vw"
                className={`object-cover ${t.flip ? "-scale-x-100" : ""}`}
              />
              {t.project && show && (
                <div className="absolute inset-0 flex flex-col items-center justify-center bg-[#000000cc] text-center text-[#fffbfb]">
                  <p className="font-montserrat text-[10px] font-semibold italic tracking-[0.95px] text-white">
                    {t.project.tagline}
                  </p>
                  <h3 className="mt-3 font-montserrat text-[25px] font-bold leading-[1.279] tracking-[5.13px] text-white">
                    {t.project.title}
                  </h3>
                  <p className="mt-3 font-montserrat text-[10px] font-medium tracking-[-0.15px] text-white">
                    {t.project.description}
                  </p>
                  <div className="mt-6 flex gap-[25px]">
                    <BracketLink
                      href={t.project.demo}
                      className="h-[27px] w-[114px] font-montserrat text-[12px] font-semibold tracking-[1.14px]"
                    >
                      DEMO
                    </BracketLink>
                    <BracketLink
                      href={t.project.more}
                      className="h-[27px] w-[114px] font-montserrat text-[12px] font-semibold tracking-[1.14px]"
                    >
                      MORE
                    </BracketLink>
                  </div>
                </div>
              )}
            </li>
          );
        })}
      </ul>

      <p className="flex h-[48px] items-center justify-center py-[11px] text-center font-montserrat text-[16px] font-semibold text-[#fffbfb] lg:text-[20px]">
        {projectsFooter}
      </p>
    </section>
  );
}

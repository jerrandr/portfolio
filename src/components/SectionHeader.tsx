import type { ReactNode } from "react";

type Props = {
  id?: string;
  children: ReactNode;
  /** Width classes, e.g. "w-[210px] lg:w-[404px]" */
  className?: string;
};

export default function SectionHeader({ id, children, className = "" }: Props) {
  return (
    <div className={className}>
      <p className="mb-3 font-mono text-[11px] font-bold uppercase tracking-[0.22em] text-[#777777]">
        / section
      </p>
      <h2
        id={id}
        className="font-montserrat text-[42px] font-black leading-[0.95] tracking-[-0.04em] text-[#0A0A0A] sm:text-[52px]"
      >
        {children}
        <span aria-hidden="true" className="ml-2 inline-block size-2.5 translate-y-[-0.12em] bg-[#FF6B00]" />
      </h2>
    </div>
  );
}

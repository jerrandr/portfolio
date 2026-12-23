import type { ComponentProps } from "react";

/** A compact editorial link with side brackets and a clear arrow affordance. */
export default function BracketLink({ className = "", children, ...props }: ComponentProps<"a">) {
  return (
    <a
      className={`inline-flex items-center justify-center gap-2 border border-current px-5 py-3 text-center font-montserrat text-[12px] font-bold uppercase tracking-[0.08em] transition-[transform,background-color,color] duration-200 hover:-translate-y-0.5 ${className}`}
      {...props}
    >
      {children}
    </a>
  );
}

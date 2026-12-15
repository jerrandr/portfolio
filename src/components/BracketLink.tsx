import type { ComponentProps } from "react";

/** Text link with the portfolio's distinctive vertical-bar treatment. */
export default function BracketLink({ className = "", children, ...props }: ComponentProps<"a">) {
  return (
    <a
      className={`inline-flex items-center justify-center border-x-2 border-solid border-current text-center transition-opacity hover:opacity-70 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-current ${className}`}
      {...props}
    >
      {children}
    </a>
  );
}

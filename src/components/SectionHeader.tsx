import Image from "next/image";
import type { ReactNode } from "react";

type Props = {
  id?: string;
  children: ReactNode;
  /** Width classes, e.g. "w-[210px] lg:w-[404px]" */
  className?: string;
  /** Optional vector frame used on desktop instead of the CSS border (Skills header). */
  frame?: string;
};

export default function SectionHeader({ id, children, className = "", frame }: Props) {
  return (
    <h2
      id={id}
      className={`relative mx-auto flex h-[68px] items-center justify-center border-8 border-solid border-black text-center font-montserrat text-[14px] font-bold leading-[1.279] tracking-[6.1px] text-black lg:h-[107px] lg:text-[30px] lg:tracking-[10.66px] ${
        frame ? "lg:border-0" : ""
      } ${className}`}
    >
      {frame && (
        <Image
          src={frame}
          alt=""
          fill
          aria-hidden
          className="pointer-events-none hidden object-fill lg:block"
        />
      )}
      <span className="relative">{children}</span>
    </h2>
  );
}

import Image from "next/image";

/** Decorative zig-zag divider between sections. */
export default function Separator({ className = "" }: { className?: string }) {
  return (
    <div className={`relative h-[12px] w-[159px] lg:w-[170px] ${className}`} aria-hidden>
      <Image src="/assets/separator-black.png" alt="" fill sizes="170px" className="object-cover" />
    </div>
  );
}

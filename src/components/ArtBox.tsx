import Image from "next/image";
import type { CSSProperties } from "react";

export type Piece =
  | {
      type: "image";
      src: string;
      /** wrapper box in design px, relative to the art box origin */
      x: number;
      y: number;
      w: number;
      h: number;
      /** inner (pre-rotation) size in design px */
      iw: number;
      ih: number;
      rotate?: number;
      skew?: number;
    }
  | {
      type: "text";
      text: string;
      x: number;
      y: number;
      w: number;
      h: number;
      iw: number;
      ih: number;
      rotate?: number;
      fontSize: number;
      tracking: number;
    };

const pc = (n: number, d: number) => `${(n / d) * 100}%`;

/**
 * Decorative composition (the "IT" logo) made of rotated pieces.
 * Everything is positioned in percentages of the art box so it scales with its container.
 */
export default function ArtBox({
  width,
  height,
  pieces,
  className = "",
  style,
}: {
  width: number;
  height: number;
  pieces: Piece[];
  className?: string;
  style?: CSSProperties;
}) {
  return (
    <div
      aria-hidden
      className={`pointer-events-none absolute [container-type:inline-size] ${className}`}
      style={{ aspectRatio: `${width} / ${height}`, ...style }}
    >
      {pieces.map((p, i) => (
        <div
          key={i}
          className="absolute flex items-center justify-center"
          style={{ left: pc(p.x, width), top: pc(p.y, height), width: pc(p.w, width), height: pc(p.h, height) }}
        >
          <div
            className="relative flex-none"
            style={{
              width: pc(p.iw, p.w),
              height: pc(p.ih, p.h),
              transform: `rotate(${p.rotate ?? 0}deg)${p.type === "image" && p.skew ? ` skewX(${p.skew}deg)` : ""}`,
            }}
          >
            {p.type === "image" ? (
              <Image src={p.src} alt="" fill sizes="600px" className="object-fill" />
            ) : (
              <div
                className="flex h-full items-center font-varela leading-none text-black"
                style={{
                  fontSize: `calc(${p.fontSize / width} * 100cqw)`,
                  letterSpacing: `calc(${p.tracking / width} * 100cqw)`,
                }}
              >
                {p.text}
              </div>
            )}
          </div>
        </div>
      ))}
    </div>
  );
}

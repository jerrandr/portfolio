import Image from "next/image";
import ArtBox, { type Piece } from "./ArtBox";
import BracketLink from "./BracketLink";
import { itberries } from "@/lib/content";

/* Desktop art: 587.76 × 683.14 (origin = Figma "Logo ITB" frame) */
const desktopPieces: Piece[] = [
  { type: "image", src: "/assets/itb/ellipse-1.svg", x: 292.52, y: 95.11, w: 240, h: 244.733, iw: 129.685, ih: 213.5, rotate: 49.16, skew: 2.53 },
  { type: "image", src: "/assets/itb/ellipse-2.svg", x: 222.12, y: 116.6, w: 135.494, h: 175.342, iw: 131.075, ih: 165.316, rotate: -4.42, skew: -2.75 },
  { type: "image", src: "/assets/itb/rectangle-26.svg", x: 0, y: 189.37, w: 503.896, h: 493.765, iw: 388.053, ih: 368.164, rotate: 23.89 },
  { type: "text", text: "IT", x: 95.9, y: 258.84, w: 347.194, h: 357.862, iw: 256.742, ih: 277.683, rotate: 23.89, fontSize: 280, tracking: 3.7867 },
];

/* Mobile art: 300.76 × 420 (origin = Figma "ITB" frame) */
const mobilePieces: Piece[] = [
  { type: "image", src: "/assets/itb/m-ellipse-1.svg", x: 104.81, y: 0, w: 168.12, h: 214.5, iw: 99.213, ih: 190.633, rotate: 23.98 },
  { type: "image", src: "/assets/itb/m-ellipse-2.svg", x: 29.62, y: 44.05, w: 174.738, h: 214.893, iw: 99.213, ih: 190.633, rotate: -26.91 },
  { type: "image", src: "/assets/itb/m-rectangle-26.svg", x: 0, y: 151.14, w: 300.759, h: 268.861, iw: 300.759, ih: 268.861 },
  { type: "text", text: "IT", x: 63.8, y: 180, w: 198.987, h: 202.785, iw: 198.987, ih: 202.785, fontSize: 213, tracking: 3.7867 },
];

export default function Itberries() {
  return (
    <section
      id="itberries"
      aria-labelledby="itberries-title"
      className="relative overflow-hidden bg-itb text-white"
    >
      {/* mobile background vector */}
      <Image
        src="/assets/itb/m-background.svg"
        alt=""
        fill
        aria-hidden
        className="object-fill lg:hidden"
      />

      {/* art */}
      <ArtBox
        width={300.76}
        height={420}
        pieces={mobilePieces}
        className="left-[10.47%] top-[14px] w-[78.74%] lg:hidden"
      />
      <ArtBox
        width={587.76}
        height={683.14}
        pieces={desktopPieces}
        className="hidden lg:block"
        style={{ width: "calc(var(--u) * 587.76)", top: "calc(var(--u) * -215)", right: "calc(var(--u) * -18)" }}
      />

      <div className="relative mx-auto flex max-w-[1920px] flex-col items-center px-[49px] pb-[69px] pt-[41px] lg:items-start lg:px-0 lg:pb-[50px] lg:pl-[calc(var(--u)*102)] lg:pt-[49px]">
        <h2
          id="itberries-title"
          className="flex h-[63px] items-center font-montserrat text-[25px] font-bold tracking-[4.63px] lg:text-[30px] lg:tracking-[5.56px]"
        >
          {itberries.title}
        </h2>
        <p className="mt-[18px] w-full max-w-[284px] text-justify font-open-sans text-[15px] leading-[1.387] lg:mt-0 lg:max-w-[1148px] lg:pr-[calc(var(--u)*300)]">
          {itberries.text}
        </p>
        <BracketLink
          href={itberries.href}
          className="mt-[49px] h-[32px] w-[139px] self-center font-montserrat text-[15px] font-semibold lg:mt-[26px] lg:self-start"
        >
          <span className="lg:hidden">MORE</span>
          <span className="hidden lg:inline">READ MORE</span>
        </BracketLink>
      </div>
    </section>
  );
}

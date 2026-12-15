import Image from "next/image";
import { footerSocials, site } from "@/lib/content";

export default function Footer() {
  return (
    <footer className="bg-ink text-white">
      <div className="mx-auto flex h-[289px] max-w-[1920px] flex-col items-center pt-[46px] lg:h-[326px] lg:pt-[69px]">
        <a
          href="#top"
          className="flex flex-col items-center transition-opacity hover:opacity-70"
          aria-label="Back to top"
        >
          <Image
            src="/assets/footer/arrow.svg"
            alt=""
            width={15}
            height={15}
            aria-hidden
            className="-rotate-90"
          />
          <span className="mt-[10px] font-montserrat text-[15px] font-bold tracking-[2.78px]">BACK TO TOP</span>
        </a>

        <ul className="mt-[43px] flex items-center gap-[28px] lg:mt-[44px]">
          {footerSocials.map((s) => (
            <li key={s.label}>
              <a href={s.href} aria-label={s.label} className="block transition-opacity hover:opacity-70">
                <Image src={s.icon} alt="" width={s.w} height={s.h} />
              </a>
            </li>
          ))}
        </ul>

        <p className="mt-auto pb-[55px] font-nunito text-[18px] lg:pb-[69px]">
          <span className="font-bold">{site.copyright.bold}</span>
          <span className="font-normal">{site.copyright.regular}</span>
        </p>
      </div>
    </footer>
  );
}

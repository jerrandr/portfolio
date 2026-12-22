import { site, socials } from "@/data/portfolio";

export default function Footer() {
  return (
    <footer className="bg-plum text-cream">
      <div className="mx-auto flex h-[289px] max-w-[1920px] flex-col items-center pt-[46px] lg:h-[326px] lg:pt-[69px]">
        <a
          href="#top"
          className="flex flex-col items-center transition-opacity hover:opacity-70"
          aria-label="Back to top"
        >
          <span aria-hidden="true" className="text-[20px] leading-none">↑</span>
          <span className="mt-[10px] font-montserrat text-[15px] font-bold tracking-[2.78px]">BACK TO TOP</span>
        </a>

        <ul className="mt-[43px] flex items-center gap-[28px] lg:mt-[44px]">
          {socials.map((social) => (
            <li key={social.label}>
              <a
                href={social.href}
                aria-label={social.label}
                className="flex size-[40px] items-center justify-center bg-coral font-montserrat text-[12px] font-bold text-ink transition-opacity hover:opacity-70"
              >
                {social.shortLabel}
              </a>
            </li>
          ))}
        </ul>

        {site.cvUrl && (
          <a href={site.cvUrl} download className="mt-5 text-sm underline underline-offset-4">
            Download CV
          </a>
        )}
        <p className="mt-auto pb-[55px] font-nunito text-[18px] lg:pb-[69px]">
          <span className="font-bold">© {site.copyright}</span>
          <span className="font-normal">. All rights reserved.</span>
        </p>
      </div>
    </footer>
  );
}

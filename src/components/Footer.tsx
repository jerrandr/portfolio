import { site, socials } from "@/data/portfolio";

export default function Footer() {
  return (
    <footer className="bg-[#0A0A0A] text-white">
      <div className="mx-auto flex min-h-[300px] max-w-[1280px] flex-col px-5 py-10 sm:px-8 lg:px-12">
        <div className="flex items-center justify-between">
          <a href="#top" aria-label="Back to top" className="flex items-center gap-3 font-montserrat text-[15px] font-black">
            <span className="flex size-10 items-center justify-center rounded-[6px] bg-[#FF6B00] text-[12px] text-[#0A0A0A]">JR</span>
            <span>{site.name}</span>
          </a>
        <a
          href="#top"
          className="flex items-center gap-3 font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-white/60 hover:text-[#FF6B00]"
          aria-label="Back to top"
        >
          Back to top <span aria-hidden="true" className="text-[18px] text-[#FF6B00]">↑</span>
        </a>
        </div>
        <div className="mt-auto flex flex-col gap-6 border-t border-white/10 pt-7 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-[12px] text-white/50">© {site.copyright}. All rights reserved.</p>
        <ul className="flex items-center gap-2">
          {socials.map((social) => (
            <li key={social.label}>
              <a
                href={social.href}
                aria-label={social.label}
                className="flex size-10 items-center justify-center rounded-[6px] border border-white/15 font-mono text-[10px] font-bold transition-colors hover:border-[#FF6B00] hover:bg-[#FF6B00] hover:text-[#0A0A0A]"
              >
                {social.shortLabel}
              </a>
            </li>
          ))}
        </ul>
        {site.cvUrl && (
          <a href={site.cvUrl} download className="text-sm underline underline-offset-4">
            Download CV
          </a>
        )}
        </div>
      </div>
    </footer>
  );
}

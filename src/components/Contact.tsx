import SectionHeader from "./SectionHeader";
import Separator from "./Separator";
import { contactIntro, site } from "@/data/portfolio";

const contacts = [
  {
    label: "LinkedIn",
    detail: "Connect professionally",
    href: "https://www.linkedin.com/in/jerryrandry",
    icon: "in",
    external: true,
  },
  {
    label: "Gmail",
    detail: site.email,
    href: `mailto:${site.email}`,
    icon: "@",
    external: false,
  },
  {
    label: "GitHub",
    detail: "Explore my projects",
    href: "https://github.com/jerrandr",
    icon: "GH",
    external: true,
  },
  {
    label: "WhatsApp",
    detail: "+261330401407",
    href: "https://wa.me/261330401407",
    icon: "WA",
    external: true,
  },
  {
    label: "Phone",
    detail: "+261 34 98 030 51",
    href: "tel:+261349803051",
    icon: "☎",
    external: false,
  },
];

export default function Contact() {
  return (
    <section id="contact" aria-labelledby="contact-title" className="bg-white">
      <div className="mx-auto max-w-[1280px] px-5 py-20 sm:px-8 lg:px-12 lg:py-28">
        <div className="grid gap-10 lg:grid-cols-[1fr_1fr] lg:items-end">
          <SectionHeader id="contact-title" className="max-w-[650px]">
            Have a project in mind?
          </SectionHeader>
          <p className="max-w-[520px] text-[16px] leading-[1.8] text-[#777777] lg:justify-self-end">
            {contactIntro}
          </p>
        </div>

        <Separator className="mt-12" />

        <ul className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {contacts.map((contact) => (
            <li key={contact.label}>
              <a
                href={contact.href}
                target={contact.external ? "_blank" : undefined}
                rel={contact.external ? "noreferrer" : undefined}
                className="group flex min-h-[136px] items-center gap-5 rounded-[12px] border border-[#E5E5E5] bg-[#F3F3F3] p-5 text-[#0A0A0A] transition-[transform,border-color,background-color] duration-200 hover:-translate-y-1 hover:border-[#FF6B00] hover:bg-white"
              >
                <span
                  aria-hidden="true"
                  className="flex size-[52px] shrink-0 items-center justify-center rounded-[8px] bg-[#0A0A0A] font-mono text-[12px] font-black text-white transition-colors group-hover:bg-[#FF6B00] group-hover:text-[#0A0A0A]"
                >
                  {contact.icon}
                </span>
                <span className="min-w-0">
                  <span className="block font-montserrat text-[17px] font-black">
                    {contact.label}
                  </span>
                  <span className="mt-2 block break-all text-[12px] leading-snug text-[#777777]">
                    {contact.detail}
                  </span>
                </span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

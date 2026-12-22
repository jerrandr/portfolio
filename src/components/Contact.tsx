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
    <section
      id="contact"
      aria-labelledby="contact-title"
      className="bg-white bg-[radial-gradient(closest-side,rgba(15,61,76,0),rgba(15,61,76,0.16))]"
    >
      <div className="mx-auto flex max-w-[1920px] flex-col items-center px-6 pb-[60px] pt-[62px] lg:pb-[68px] lg:pt-[142px]">
        <SectionHeader id="contact-title" className="w-[156px] lg:w-[367px]">
          CONTACT
        </SectionHeader>

        <p className="mt-[40px] w-full max-w-[313px] text-center font-open-sans text-[15px] font-light leading-[1.387] text-black lg:mt-[59px] lg:max-w-[763px] lg:font-normal">
          {contactIntro}
        </p>

        <Separator className="mt-[32px] lg:mt-[42px]" />

        <ul className="mt-[38px] grid w-full max-w-[1120px] grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 lg:mt-[56px] lg:grid-cols-3 lg:gap-6">
          {contacts.map((contact) => (
            <li key={contact.label}>
              <a
                href={contact.href}
                target={contact.external ? "_blank" : undefined}
                rel={contact.external ? "noreferrer" : undefined}
                className="group flex min-h-[132px] w-full items-center gap-5 border border-[#9fcfc4] bg-white p-5 text-black shadow-[0_6px_18px_#0a2c381a] transition duration-200 hover:-translate-y-1 hover:border-black hover:shadow-[0_12px_28px_#0a2c3820] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-black sm:p-6 lg:min-h-[152px] lg:gap-6 lg:p-7"
              >
                <span
                  aria-hidden="true"
                  className="flex size-[52px] shrink-0 items-center justify-center border-2 border-black bg-chip font-montserrat text-[17px] font-bold lg:size-[60px] lg:text-[19px]"
                >
                  {contact.icon}
                </span>
                <span className="min-w-0">
                  <span className="block font-montserrat text-[18px] font-bold tracking-[1px] sm:text-[19px] lg:text-[21px]">
                    {contact.label}
                  </span>
                  <span className="mt-2 block break-all font-open-sans text-[13px] leading-snug text-[#2b5560] sm:text-[14px]">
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

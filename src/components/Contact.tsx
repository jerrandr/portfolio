"use client";

import { useState, type FormEvent } from "react";
import SectionHeader from "./SectionHeader";
import Separator from "./Separator";
import { contactIntro, site, socials } from "@/data/portfolio";

type Status = "idle" | "sending" | "sent" | "error";

/** Set NEXT_PUBLIC_FORM_ENDPOINT to your Formspree URL, e.g. https://formspree.io/f/xxxxxxxx */
const ENDPOINT = process.env.NEXT_PUBLIC_FORM_ENDPOINT;

const field =
  "block w-full bg-transparent pl-[13px] pr-3 font-montserrat text-[12px] font-bold tracking-[0.48px] text-black outline-none placeholder:text-placeholder focus-visible:bg-black/5 lg:pl-[14px] lg:text-[14px] lg:tracking-[0.56px]";
const wrap = "relative w-full border-b-[5px] border-l-[5px] border-solid border-black";

export default function Contact() {
  const [status, setStatus] = useState<Status>("idle");

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!ENDPOINT) {
      setStatus("error");
      return;
    }
    const form = e.currentTarget;
    setStatus("sending");
    try {
      const res = await fetch(ENDPOINT, {
        method: "POST",
        body: new FormData(form),
        headers: { Accept: "application/json" },
      });
      if (!res.ok) throw new Error(String(res.status));
      form.reset();
      setStatus("sent");
    } catch {
      setStatus("error");
    }
  }

  return (
    <section
      id="contact"
      aria-labelledby="contact-title"
      className="bg-white bg-[radial-gradient(closest-side,rgba(26,21,21,0),rgba(0,0,0,0.16))]"
    >
      <div className="mx-auto flex max-w-[1920px] flex-col items-center px-6 pb-[60px] pt-[62px] lg:pb-[68px] lg:pt-[142px]">
        <SectionHeader id="contact-title" className="w-[156px] lg:w-[367px]">
          CONTACT
        </SectionHeader>

        <p className="mt-[40px] w-full max-w-[313px] text-center font-open-sans text-[15px] font-light leading-[1.387] text-black lg:mt-[59px] lg:max-w-[763px] lg:font-normal">
          {contactIntro}
        </p>

        <a
          href={`mailto:${site.email}`}
          className="mt-7 border-x-[3px] border-black px-5 py-3 font-montserrat text-[13px] font-bold tracking-[1px] text-black transition-opacity hover:opacity-70 lg:text-[15px]"
        >
          {site.email}
        </a>
        <ul className="mt-5 flex gap-7">
          {socials
            .filter((social) => social.label !== "Email")
            .map((social) => (
              <li key={social.label}>
                <a
                  href={social.href}
                  target="_blank"
                  rel="noreferrer"
                  className="font-montserrat text-[12px] font-bold tracking-[1px] text-black underline underline-offset-4 transition-opacity hover:opacity-70"
                >
                  {social.label}
                </a>
              </li>
            ))}
        </ul>

        <Separator className="mt-[16px] lg:mt-[8px]" />

        <form
          onSubmit={onSubmit}
          className="mt-[65px] flex w-full max-w-[243px] flex-col gap-[48px] lg:mt-[122px] lg:max-w-[609px]"
        >
          <div className={`${wrap} h-[48px]`}>
            <label htmlFor="name" className="sr-only">Name</label>
            <input id="name" name="name" required autoComplete="name" placeholder="ENTER YOUR NAME*" className={`${field} h-[43px] lg:h-[48px]`} />
          </div>
          <div className={`${wrap} h-[48px]`}>
            <label htmlFor="email" className="sr-only">Email</label>
            <input id="email" name="email" type="email" required autoComplete="email" placeholder="ENTER YOUR EMAIL*" className={`${field} h-[43px] lg:h-[48px]`} />
          </div>
          <div className={`${wrap} h-[48px]`}>
            <label htmlFor="phone" className="sr-only">Phone number</label>
            <input id="phone" name="phone" type="tel" autoComplete="tel" placeholder="PHONE NUMBER" className={`${field} h-[43px] lg:h-[48px]`} />
          </div>
          <div className={`${wrap} h-[170px] lg:h-[189px]`}>
            <label htmlFor="message" className="sr-only">Your message</label>
            <textarea id="message" name="message" required placeholder="YOUR MESSAGE*" className={`${field} h-full resize-none py-[14px]`} />
          </div>

          <div className="mt-[5px] flex flex-col items-center gap-4 lg:mt-[9px]">
            <button
              type="submit"
              disabled={status === "sending"}
              className="inline-flex h-[40px] w-[141px] items-center justify-center border-x-[3px] border-solid border-black text-center font-montserrat text-[13px] font-bold tracking-[1.3px] text-black transition-opacity hover:opacity-70 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-black disabled:opacity-60 lg:h-[45px] lg:w-[197px] lg:text-[16px] lg:tracking-[1.6px]"
            >
              {status === "sending" ? "SENDING…" : "SUBMIT"}
            </button>
            <p role="status" aria-live="polite" className="min-h-[20px] text-center font-open-sans text-[14px] text-black">
              {status === "sent" && "Thanks! Your message has been sent."}
              {status === "error" &&
                (ENDPOINT
                  ? "Something went wrong. Please try again."
                  : "The form is not connected yet. Please email me directly.")}
            </p>
          </div>
        </form>
      </div>
    </section>
  );
}

"use client";

import { contactInfo } from "@/app/data/works";
import { siteCopy, t } from "@/app/data/site";
import { useLanguage } from "./LanguageProvider";

function makeHref(label: string, value: string) {
  if (!value || value === "placeholder") return "#";
  if (label === "Email") return `mailto:${value}`;
  if (value.startsWith("http://") || value.startsWith("https://")) return value;

  const cleanValue = value.replace(/^@/, "");

  if (label === "Instagram") return `https://www.instagram.com/${cleanValue}`;
  if (label === "YouTube" || label === "Youtube") return `https://www.youtube.com/${value.startsWith("@") ? value : `@${cleanValue}`}`;
  if (label === "LinkedIn") return value.includes(".") ? `https://${value}` : `https://www.linkedin.com/in/${cleanValue}`;
  if (label === "Vimeo") return value.includes(".") ? `https://${value}` : `https://vimeo.com/${cleanValue}`;
  if (label === "Behance") return value.includes(".") ? `https://${value}` : `https://www.behance.net/${cleanValue}`;

  return value.includes(".") ? `https://${value}` : "#";
}

export default function Footer() {
  const { language } = useLanguage();
  const links = Object.entries(contactInfo).map(([key, value]) => {
    const labelMap: Record<string, string> = {
      email: "Email",
      instagram: "Instagram",
      youtube: "YouTube",
      Youtube: "YouTube",
      vimeo: "Vimeo",
      behance: "Behance",
      linkedin: "LinkedIn"
    };
    const label = labelMap[key] ?? key.charAt(0).toUpperCase() + key.slice(1);
    return {
      label,
      value,
      href: makeHref(label, value)
    };
  });

  return (
    <footer id="contact" className="border-t border-black/[0.08] py-12 sm:py-16">
      <div className="site-shell flex flex-col gap-8 md:flex-row md:items-end md:justify-between md:gap-10">
        <div>
          <p className="text-xs font-medium uppercase tracking-[0.2em] text-black/42 sm:text-sm sm:tracking-[0.22em]">
            {t(siteCopy.footer.label, language)}
          </p>
          <h2 className="mt-5 max-w-3xl text-[clamp(2rem,9.6vw,4.9rem)] font-semibold leading-[1.02] tracking-normal sm:leading-[0.98]">
            {t(siteCopy.footer.heading, language)}
          </h2>
        </div>
        <div className="grid w-full gap-2 text-sm text-black/62 md:w-auto md:gap-3">
          {links.map(({ label, href, value }) => (
            <a
              key={label}
              href={href}
              target={href.startsWith("http") ? "_blank" : undefined}
              rel={href.startsWith("http") ? "noreferrer" : undefined}
              className="flex min-h-11 w-full min-w-0 flex-col justify-center gap-1 border-b border-black/[0.08] py-2 transition duration-300 hover:text-black sm:flex-row sm:justify-between sm:gap-8 md:min-w-60"
            >
              <span>{label}</span>
              <span className="break-all text-black/52 sm:text-right">{value}</span>
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}

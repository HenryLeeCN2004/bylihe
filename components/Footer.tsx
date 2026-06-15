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
    <footer id="contact" className="border-t border-black/[0.08] py-16">
      <div className="site-shell flex flex-col gap-10 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="text-sm font-medium uppercase tracking-[0.22em] text-black/42">
            {t(siteCopy.footer.label, language)}
          </p>
          <h2 className="mt-5 max-w-3xl text-[clamp(2.35rem,5.1vw,4.9rem)] font-semibold leading-[0.98] tracking-normal">
            {t(siteCopy.footer.heading, language)}
          </h2>
        </div>
        <div className="grid gap-3 text-sm text-black/62">
          {links.map(({ label, href, value }) => (
            <a
              key={label}
              href={href}
              target={href.startsWith("http") ? "_blank" : undefined}
              rel={href.startsWith("http") ? "noreferrer" : undefined}
              className="flex min-w-60 justify-between gap-8 border-b border-black/[0.08] pb-2 transition duration-300 hover:text-black"
            >
              <span>{label}</span>
              <span>{value}</span>
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}

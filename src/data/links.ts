import type { LinkItem } from "./types";

export const links: {
  email: LinkItem;
  whatsapp: LinkItem;
  portfolio: LinkItem;
  linkedin: LinkItem;
  github: LinkItem;
  instagram: LinkItem;
} = {
  email: {
    label: "lzarandon.dev@gmail.com",
    href: "mailto:lzarandon.dev@gmail.com",
  },
  whatsapp: {
    label: "+5492613828489",
    href: "https://wa.me/5492613828489",
    external: true,
  },
  portfolio: {
    label: "lucaszarandon.dev",
    href: "https://lucaszarandon.dev",
    external: true,
  },
  linkedin: {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/lucas-zarandon/",
    external: true,
  },
  github: {
    label: "GitHub",
    href: "https://www.github.com/lucaszhh",
    external: true,
  },
  instagram: {
    label: "Instagram",
    href: "https://instagram.com/lucaszarandon.dev",
    external: true,
  },
};

export const cvHref = "/Frontend Engineer - Lucas Zarandon.pdf";
export const cvName = "Lucas Zarandon - Frontend Engineer.pdf";

export const playStore = "https://play.google.com/store/apps/details?id=gob.mendoza.mendozaxmi";

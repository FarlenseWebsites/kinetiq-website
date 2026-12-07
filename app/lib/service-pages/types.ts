// Shared shape for the SEO service pages (muscle strain, sports, female physio …).
// Each page is just data — ServicePage.tsx renders it using the client's design blocks.
//
// Inline links: write [link text](/path/) inside any text string.

import type { ServiceIconName } from "../../components/service-page/serviceIcons"

/** Two-tone heading from the designs: purple main text + orange accent line before/after it. */
export type Heading = {
  text: string // purple part
  accent?: string // orange part
  accentPosition?: "before" | "after" // default "before"
}

export type CardItem = {
  title: string
  body?: string
  bullets?: string[]
  image?: string
  imageAlt?: string
  icon?: ServiceIconName
}

type Base = {
  id: string
  heading: Heading
  intro?: string
  /** decorative orange half-circle at the page edge, as in the designs */
  decor?: "left" | "right"
}

export type Section =
  /** Numbered pill cards — "peach" (female: Why women choose us) or "dark" (sports: Return-to-play). */
  | (Base & { kind: "numberPills"; tone: "peach" | "dark"; items: CardItem[] })
  /** Full-bleed purple bands with a round photo (female: conditions, sports: why athletes). */
  | (Base & { kind: "photoBands"; items: CardItem[] })
  /** Coloured chevron strip (female: life stages). */
  | (Base & { kind: "chevrons"; items: CardItem[] })
  /** Round icon + big orange number (first visit, treatment steps, injuries). */
  | (Base & { kind: "iconSteps"; tone: "lavender" | "peach"; items: CardItem[] })
  /** Circles joined by an orange line (female: home visits, muscle: when to see a physio). */
  | (Base & { kind: "circles"; tone: "purple" | "lavender"; centerLogo?: boolean; items: CardItem[] })
  /** Round photo + text + orange info box (muscle: what is a muscle strain). */
  | (Base & { kind: "intro"; image: string; imageAlt: string; body: string; box: { title: string; bullets: string[] } })
  /** Arch-topped purple cards (muscle: grades). */
  | (Base & { kind: "arches"; items: CardItem[] })
  /** Peach gradient columns with bullet lists (muscle: symptoms & causes). */
  | (Base & { kind: "columns"; items: CardItem[] })
  /** Full-width photo strip with an orange top border. */
  | { kind: "banner"; id: string; image: string; imageAlt: string }
  /** Four photos in one circle with pill labels around it (muscle: therapies, sports: athletes). */
  | (Base & { kind: "quad"; tone: "dark" | "peach"; items: CardItem[] })
  /** Outlined pill list beside a large round photo (muscle: prevention). */
  | (Base & { kind: "pillList"; image: string; imageAlt: string; items: CardItem[] })
  /** Shield cards with a round photo on top (sports: technology). */
  | (Base & { kind: "shields"; items: CardItem[] })
  /** Map cards for the two clinics (sports, just under the hero). */
  | { kind: "maps"; id: string; items: { image: string; imageAlt: string; href: string }[] }
  /** Dark gradient block with a wave top that wraps other sections (muscle). */
  | { kind: "darkGroup"; id: string; sections: Section[] }
  | (Base & { kind: "team"; members: { name: string; detail: string }[] })
  | (Base & { kind: "reviews"; reviews: { text: string; name: string }[] })
  | (Base & { kind: "clinics" })
  | (Base & { kind: "faq"; items: { q: string; a: string }[] })

export type ServicePageData = {
  path: string // e.g. "/best-sports-physiotherapist-in-gurgaon/"
  metaTitle: string
  metaDescription: string
  keywords?: string[]
  ogImage: string // 1200×630 JPG for social shares (WhatsApp/Facebook don't read AVIF)
  breadcrumb: string // last crumb, e.g. "Sports Physiotherapist"
  serviceName: string // used in the Service schema
  hero: {
    heading: Heading // rendered as the H1
    intro: string
    image: string
    imageAlt: string
    imagePosition?: string // CSS object-position for the round crop, e.g. "25% 50%"
    theme: "purple" | "orange" // colour of the big background circle
  }
  sections: Section[]
  cta: {
    heading: string
    body: string
    bullets?: string[]
    footer?: string
  }
}

/** Plain text of a two-tone heading, in reading order. */
export function headingText(h: Heading): string {
  if (!h.accent) return h.text
  return h.accentPosition === "after" ? `${h.text} ${h.accent}` : `${h.accent} ${h.text}`
}

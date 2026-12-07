import type { Metadata } from "next"
import JsonLd from "../seo/JsonLd"
import ServicePage from "./ServicePage"
import { buildServicePageSchema } from "../../lib/schema"
import { headingText, type ServicePageData } from "../../lib/service-pages/types"

// Helpers so each app/<slug>/page.tsx stays 5 lines long.

export function serviceMetadata(d: ServicePageData): Metadata {
  const image = { url: d.ogImage, width: 1200, height: 630, alt: headingText(d.hero.heading) }
  return {
    title: { absolute: d.metaTitle }, // skip the "| KinetiQ Physiotherapy" template
    description: d.metaDescription,
    keywords: d.keywords,
    alternates: { canonical: d.path },
    robots: {
      index: true,
      follow: true,
      googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 },
    },
    openGraph: {
      title: d.metaTitle,
      description: d.metaDescription,
      url: d.path,
      siteName: "KinetiQ Physiotherapy",
      images: [image],
      locale: "en_IN",
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: d.metaTitle,
      description: d.metaDescription,
      images: [image.url],
    },
  }
}

export function ServiceRoute({ data }: { data: ServicePageData }) {
  const faqs = data.sections.flatMap((s) => (s.kind === "faq" ? s.items : []))
  return (
    <>
      <JsonLd
        data={buildServicePageSchema({
          path: data.path,
          metaTitle: data.metaTitle,
          metaDescription: data.metaDescription,
          breadcrumb: data.breadcrumb,
          serviceName: data.serviceName,
          heroImage: data.ogImage,
          faqs,
        })}
      />
      <ServicePage data={data} />
    </>
  )
}

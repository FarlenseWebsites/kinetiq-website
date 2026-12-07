"use client"

import { usePathname } from "next/navigation"
import JsonLd from "./JsonLd"
import { siteSchema } from "../../lib/schema"
import { SERVICE_PATHS } from "../../lib/service-pages/paths"

// Site-wide schema (Organization, clinics, WebSite) for every page,
// except the service pages listed here, which are kept schema-free.
const NO_SCHEMA = [SERVICE_PATHS.female, SERVICE_PATHS.sports, SERVICE_PATHS.muscleStrain].map((p) => p.replace(/\/$/, ""))

export default function SiteJsonLd() {
  const path = (usePathname() ?? "").replace(/\/$/, "")
  if (NO_SCHEMA.includes(path)) return null
  return <JsonLd data={siteSchema} />
}

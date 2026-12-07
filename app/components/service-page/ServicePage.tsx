import type { ReactNode } from "react"
import Image from "next/image"
import Link from "next/link"
import { FaWhatsapp } from "react-icons/fa6"
import { FiChevronRight } from "react-icons/fi"
import type { CardItem, Heading, Section, ServicePageData } from "../../lib/service-pages/types"
import { BOOK_URL, CLINICS, WHATSAPP_URL } from "../../lib/service-pages/clinics"
import { SERVICE_ICONS } from "./serviceIcons"

/* Brand colours used in the client designs */
const C = {
  purple: "#67618C",
  dark: "#33304A",
  lavender: "#B0ACDA",
  peach: "#F9DCC7",
  peachDeep: "#F8C9A8",
  orange: "#FF914D",
  cream: "#F5EFE4",
}

const wrap = "mx-auto w-full max-w-6xl px-5 sm:px-8"
// Left padding that lines content up with `wrap` while the element itself runs to the screen edge.
const bleedPad = "max(1.25rem, calc((100vw - 72rem) / 2 + 2rem))"

/* ---------- inline [text](href) links ---------- */
function RichText({ text, onDark = false }: { text: string; onDark?: boolean }) {
  const parts = text.split(/(\[[^\]]+\]\([^)]+\))/g)
  return (
    <>
      {parts.map((part, i) => {
        const m = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/)
        if (!m) return <span key={i}>{part}</span>
        return (
          <Link
            key={i}
            href={m[2]}
            className={`underline underline-offset-2 transition-colors ${onDark ? "text-white hover:text-[#FF914D]" : "text-[#67618C] hover:text-[#FF914D]"}`}
          >
            {m[1]}
          </Link>
        )
      })}
    </>
  )
}

/* ---------- small decorative bits ---------- */
function DotRow() {
  const colors = [C.orange, C.purple, C.lavender]
  return (
    <div aria-hidden className="flex gap-1.5">
      {Array.from({ length: 12 }).map((_, i) => (
        <span key={i} className="h-2.5 w-2.5 rounded-full" style={{ background: colors[i % 3] }} />
      ))}
    </div>
  )
}

/** The KinetiQ "ring of dots" mark used in the home-visit block. */
function DotRing({ className = "" }: { className?: string }) {
  const ring = (n: number, r: number, color: string) =>
    Array.from({ length: n }).map((_, i) => {
      const a = (i / n) * Math.PI * 2
      return <circle key={`${r}-${i}`} cx={50 + r * Math.cos(a)} cy={50 + r * Math.sin(a)} r={2.6} fill={color} />
    })
  return (
    <svg aria-hidden viewBox="0 0 100 100" className={className}>
      {ring(22, 38, C.purple)}
      {ring(14, 24, C.orange)}
    </svg>
  )
}

function EdgeDot({ side }: { side: "left" | "right" }) {
  return (
    <span
      aria-hidden
      className={`pointer-events-none absolute top-6 hidden h-24 w-24 rounded-full bg-[#FF914D] xl:block ${side === "right" ? "-right-12" : "-left-12"}`}
    />
  )
}

function SectionHead({ heading, intro, onDark = false, as: Tag = "h2" }: { heading: Heading; intro?: string; onDark?: boolean; as?: "h1" | "h2" }) {
  const accent = heading.accent && (
    <span className="block text-[clamp(1.4rem,3vw,2rem)] font-normal leading-tight text-[#FF914D]">{heading.accent}</span>
  )
  const after = heading.accentPosition === "after"
  return (
    <div className="mb-10 max-w-4xl">
      <Tag className={`font-medium leading-tight ${onDark ? "text-white" : "text-[#67618C]"} text-[clamp(1.75rem,3.6vw,2.6rem)]`}>
        {!after && accent}
        {!after && accent && " "}
        <span className="block">{heading.text}</span>
        {after && accent && " "}
        {after && accent}
      </Tag>
      {intro && (
        <p className={`mt-5 max-w-2xl text-base leading-7 ${onDark ? "text-white/90" : "text-[#67618C]"}`}>
          <RichText text={intro} onDark={onDark} />
        </p>
      )}
    </div>
  )
}

function Body({ item, onDark = false, className = "" }: { item: CardItem; onDark?: boolean; className?: string }) {
  return (
    <>
      {item.body && (
        <p className={`text-[15px] leading-6 ${onDark ? "text-white/90" : "text-[#67618C]"} ${className}`}>
          <RichText text={item.body} onDark={onDark} />
        </p>
      )}
      {item.bullets && (
        <ul className={`list-disc space-y-1 pl-5 text-left ${onDark ? "text-white/90" : "text-[#67618C]"} ${className}`}>
          {item.bullets.map((b) => (
            <li key={b}>
              <RichText text={b} onDark={onDark} />
            </li>
          ))}
        </ul>
      )}
    </>
  )
}

function RoundPhoto({ src, alt, className = "", sizes = "240px" }: { src: string; alt: string; className?: string; sizes?: string }) {
  return (
    <div className={`relative aspect-square overflow-hidden rounded-full ${className}`}>
      <Image src={src} alt={alt} fill sizes={sizes} className="scale-105 object-cover" />
    </div>
  )
}

/* ---------- section blocks ---------- */
function Block({ section, onDark = false }: { section: Section; onDark?: boolean }) {
  switch (section.kind) {
    /* Numbered pills */
    case "numberPills":
      return (
        <Shell section={section} onDark={onDark}>
          <ol className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {section.items.map((item, i) =>
              section.tone === "peach" ? (
                <li
                  key={item.title}
                  className="rounded-full p-2.5 sm:p-3"
                  style={{ background: `linear-gradient(${i % 2 ? "270deg" : "90deg"}, ${C.orange} 0%, ${C.peach} 45%, ${C.peach} 75%, ${C.orange} 100%)` }}
                >
                  <div className="flex h-full items-center gap-4 rounded-full bg-[#F9DCC7] px-6 py-5 sm:px-8">
                    <span className="text-6xl font-medium leading-none text-[#67618C] sm:text-7xl">{i + 1}</span>
                    <div>
                      <h3 className="text-lg font-medium text-[#67618C] sm:text-xl">{item.title}</h3>
                      <Body item={item} className="mt-2 text-[13px] leading-5" />
                    </div>
                  </div>
                </li>
              ) : (
                <li
                  key={item.title}
                  className="flex items-center gap-4 rounded-full bg-linear-to-b from-[#67618C] to-[#33304A] px-7 py-6 shadow-lg sm:px-10"
                >
                  <span className="text-7xl font-medium leading-none text-[#FF914D] sm:text-8xl">{i + 1}</span>
                  <div>
                    <h3 className="text-lg font-medium text-white sm:text-xl">{item.title}</h3>
                    <Body item={item} onDark className="mt-2 text-[13px] leading-5" />
                  </div>
                </li>
              ),
            )}
          </ol>
        </Shell>
      )

    /* Purple bands with a round photo */
    case "photoBands":
      return (
        <section id={section.id} className="relative py-14 sm:py-16">
          {section.decor && <EdgeDot side={section.decor} />}
          <div className={wrap}>
            <SectionHead heading={section.heading} intro={section.intro} onDark={onDark} />
          </div>
          <div className="grid grid-cols-1 gap-x-8 gap-y-8 md:grid-cols-2">
            {section.items.map((item, i) => {
              const left = i % 2 === 0
              return (
                <div
                  key={item.title}
                  className={`flex items-center gap-4 border-y-2 border-[#FF914D] ${left ? "flex-row rounded-r-full border-r-2 bg-linear-to-r" : "flex-row-reverse rounded-l-full border-l-2 bg-linear-to-l"} from-[#67618C] to-[#DCD8E0]`}
                >
                  <div className={`flex-1 py-6 ${left ? "pl-6 sm:pl-10" : "pr-6 text-right sm:pr-10"}`}>
                    <h3 className="text-lg font-semibold text-white sm:text-xl">{item.title}</h3>
                    <Body item={item} onDark className="mt-3 text-white" />
                  </div>
                  {item.image && (
                    <div className="m-1.5 shrink-0 rounded-full bg-[#DCD8E0] p-1.5 sm:m-2">
                      <RoundPhoto src={item.image} alt={item.imageAlt ?? item.title} className="w-28 sm:w-44 md:w-36 lg:w-52" />
                    </div>
                  )}
                </div>
              )
            })}
          </div>
        </section>
      )

    /* Chevron strip */
    case "chevrons": {
      const bgs = [C.orange, C.lavender, C.purple, C.dark]
      return (
        <Shell section={section} onDark={onDark}>
          <ol className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4 lg:gap-0">
            {section.items.map((item, i) => (
              <li
                key={item.title}
                className={`rounded-2xl px-6 py-7 lg:rounded-none lg:py-10 ${i === 0 ? "lg:pl-5 lg:pr-12 lg:[clip-path:polygon(0_0,88%_0,100%_50%,88%_100%,0_100%)]" : "lg:-ml-3 lg:pl-12 lg:pr-12 lg:[clip-path:polygon(0_0,88%_0,100%_50%,88%_100%,0_100%,12%_50%)]"}`}
                style={{ background: bgs[i % bgs.length] }}
              >
                <h3 className="text-xl font-medium text-white">{item.title}</h3>
                <Body item={item} onDark className="mt-3 text-white" />
              </li>
            ))}
          </ol>
        </Shell>
      )
    }

    /* Round icons + big numbers */
    case "iconSteps":
      return (
        <Shell section={section} onDark={onDark}>
          <ol className="grid grid-cols-1 gap-x-10 gap-y-8 md:grid-cols-2">
            {section.items.map((item, i) => {
              const Icon = item.icon ? SERVICE_ICONS[item.icon] : null
              return (
                <li key={item.title} className="flex items-center gap-5">
                  <span
                    className="flex h-24 w-24 shrink-0 items-center justify-center rounded-full sm:h-36 sm:w-36 lg:h-40 lg:w-40"
                    style={{ background: section.tone === "lavender" ? C.lavender : C.peach }}
                  >
                    {Icon && <Icon aria-hidden className="h-12 w-12 text-[#67618C] sm:h-16 sm:w-16 lg:h-20 lg:w-20" />}
                  </span>
                  <div>
                    <h3 className="flex items-end gap-1 text-lg font-medium leading-tight text-[#67618C] sm:text-xl">
                      <span className="text-5xl font-medium leading-[0.8] text-[#FF914D]">{i + 1}</span>
                      <span>{item.title}</span>
                    </h3>
                    <Body item={item} onDark={onDark} className="mt-1.5 text-[15px]" />
                  </div>
                </li>
              )
            })}
          </ol>
        </Shell>
      )

    /* Circles on a line */
    case "circles": {
      const nodes: (CardItem | "logo")[] = [...section.items]
      if (section.centerLogo) nodes.splice(Math.ceil(nodes.length / 2), 0, "logo")
      return (
        <Shell section={section} onDark={onDark}>
          <div className="relative">
            <span aria-hidden className="absolute left-1/2 top-1/2 hidden h-0.5 w-screen -translate-x-1/2 bg-[#FF914D] md:block" />
            <div className="relative flex flex-col items-center gap-6 md:flex-row md:justify-around">
              {nodes.map((n) =>
                n === "logo" ? (
                  <div key="logo" className="hidden h-44 w-44 shrink-0 items-center justify-center rounded-full border-2 border-[#FF914D] bg-[#F5EFE4] md:flex lg:h-56 lg:w-56">
                    <DotRing className="h-32 w-32 lg:h-40 lg:w-40" />
                  </div>
                ) : (
                  <div
                    key={n.title}
                    className="flex h-64 w-64 shrink-0 flex-col items-center justify-center rounded-full px-8 text-center md:h-56 md:w-56 md:px-6 lg:h-64 lg:w-64 lg:px-8"
                    style={{ background: section.tone === "purple" ? C.purple : C.lavender }}
                  >
                    <h3 className="text-lg font-semibold leading-snug text-white">{n.title}</h3>
                    <Body item={n} onDark className="mt-3 text-sm! text-white" />
                  </div>
                ),
              )}
            </div>
          </div>
        </Shell>
      )
    }

    /* Round photo + text + orange info box */
    case "intro":
      return (
        <section id={section.id} className="relative overflow-hidden py-14 sm:py-20">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-2">
            <div className="relative px-5 lg:px-0">
              <div className="relative mx-auto aspect-square w-full max-w-md overflow-hidden rounded-full lg:-ml-16 lg:max-w-none lg:w-[105%]">
                <Image src={section.image} alt={section.imageAlt} fill sizes="(min-width:1024px) 50vw, 90vw" className="object-cover" />
              </div>
              <span aria-hidden className="absolute right-8 top-10 h-20 w-20 rounded-full bg-[#67618C] lg:right-4" />
            </div>
            <div className="relative z-10">
              <div className="px-5 sm:px-8 lg:pl-0 lg:pr-16">
                <SectionHead heading={section.heading} intro={section.body} onDark={onDark} />
              </div>
              <div className="bg-[#FF914D] px-8 py-8 text-white lg:-ml-24 lg:pl-24">
                <h3 className="text-base font-semibold">{section.box.title}</h3>
                <ul className="mt-4 list-disc space-y-1 pl-5 text-[15px]">
                  {section.box.bullets.map((b) => (
                    <li key={b}>{b}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>
      )

    /* Arch cards */
    case "arches":
      return (
        <Shell section={section} onDark={onDark}>
          <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
            {section.items.map((item) => (
              <div key={item.title} className="mx-auto w-full max-w-sm rounded-t-full bg-linear-to-b from-[#67618C] via-[#9F9AB8] to-[#F5EFE4] px-8 pb-24 pt-12 text-center">
                <h3 className="text-3xl font-medium text-white">{item.title}</h3>
                <Body item={item} onDark className="mt-6 text-white" />
              </div>
            ))}
          </div>
        </Shell>
      )

    /* Peach columns */
    case "columns":
      return (
        <Shell section={section} onDark={onDark}>
          <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
            {section.items.map((item) => (
              <div key={item.title} className="bg-linear-to-b from-[#F5EFE4] to-[#F8C9A8] px-8 pb-14 pt-14">
                <h3 className="min-h-14 text-center text-lg font-semibold text-[#67618C]">{item.title}</h3>
                <Body item={item} className="mt-6 text-lg" />
              </div>
            ))}
          </div>
        </Shell>
      )

    /* Full-width photo strip */
    case "banner":
      return (
        <div id={section.id} className="relative aspect-video max-h-[620px] w-full border-t-[14px] border-[#FF914D]">
          <Image src={section.image} alt={section.imageAlt} fill sizes="100vw" className="object-cover object-[50%_20%]" />
        </div>
      )

    /* Four photos in a circle */
    case "quad": {
      const pos = ["lg:left-0 lg:top-[4%]", "lg:right-0 lg:top-[4%]", "lg:left-0 lg:bottom-[4%]", "lg:right-0 lg:bottom-[4%]"]
      const dark = section.tone === "dark"
      return (
        <Shell section={section} onDark={onDark}>
          <div className="relative">
            <div className={`mx-auto grid aspect-square w-full max-w-[520px] grid-cols-2 grid-rows-2 gap-2 overflow-hidden rounded-full ${dark ? "border-2 border-[#FF914D]" : ""}`}>
              {section.items.map((item) => (
                <div key={item.title} className="relative">
                  {item.image && <Image src={item.image} alt={item.imageAlt ?? item.title} fill sizes="260px" className="object-cover" />}
                </div>
              ))}
            </div>
            <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:contents">
              {section.items.map((item, i) => (
                <div
                  key={item.title}
                  className={`rounded-full px-8 py-5 text-center lg:absolute lg:w-[270px] xl:w-[320px] ${pos[i % 4]} ${dark ? "bg-linear-to-r from-[#67618C] to-[#33304A]" : "bg-[#F8C9A8]"}`}
                >
                  <h3 className={`text-lg font-semibold ${dark ? "text-white" : "text-[#67618C]"}`}>{item.title}</h3>
                  <Body item={item} onDark={dark} className="mt-2" />
                </div>
              ))}
            </div>
          </div>
        </Shell>
      )
    }

    /* Outlined pills + big photo */
    case "pillList":
      return (
        <section id={section.id} className="relative py-14 sm:py-16">
          <div className={wrap}>
            <SectionHead heading={section.heading} intro={section.intro} onDark={onDark} />
          </div>
          <div className="relative grid grid-cols-1 items-center gap-10 lg:grid-cols-[1fr_1fr]">
            <ul className="space-y-6 pr-5 lg:pr-0">
              {section.items.map((item) => (
                <li
                  key={item.title}
                  className="flex flex-col items-start gap-1 rounded-r-full border-2 border-l-0 border-[#67618C] bg-[#F5EFE4] py-4 pr-10 sm:flex-row sm:items-center sm:gap-6"
                  style={{ paddingLeft: bleedPad }}
                >
                  <h3 className="shrink-0 text-2xl sm:w-56 sm:text-right font-semibold leading-tight text-[#67618C] sm:text-3xl">{item.title}</h3>
                  <Body item={item} className="text-[15px]" />
                </li>
              ))}
            </ul>
            <div className="relative px-5 lg:px-0">
              <div className="relative mx-auto aspect-square w-full max-w-md overflow-hidden rounded-full lg:ml-0 lg:max-w-none lg:w-[110%]">
                <Image src={section.image} alt={section.imageAlt} fill sizes="(min-width:1024px) 50vw, 90vw" className="object-cover" />
              </div>
              <span aria-hidden className="absolute bottom-2 left-10 h-28 w-28 rounded-full bg-[#FF914D]" />
            </div>
          </div>
        </section>
      )

    /* Shield cards */
    case "shields":
      return (
        <Shell section={section} onDark={onDark}>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {section.items.map((item) => (
              <div
                key={item.title}
                className="mx-auto w-full max-w-[260px] overflow-hidden rounded-t-full bg-[#67618C] [clip-path:polygon(0_0,100%_0,100%_92%,50%_100%,0_92%)]"
              >
                <div className="relative p-5">
                  <span aria-hidden className="absolute inset-x-0 top-0 h-1/2 bg-[#B0ACDA]" />
                  {item.image && <RoundPhoto src={item.image} alt={item.imageAlt ?? item.title} className="relative w-full" />}
                </div>
                <div className="px-5 pb-16 pt-3 text-center">
                  <h3 className="text-xl font-semibold leading-snug text-white">{item.title}</h3>
                  <Body item={item} onDark className="mt-4 text-[15px] text-white" />
                </div>
              </div>
            ))}
          </div>
        </Shell>
      )

    /* Clinic map cards */
    case "maps":
      return (
        <section id={section.id} aria-label="Our clinic locations" className="relative py-10 sm:py-14">
          <span aria-hidden className="absolute left-0 top-1/2 hidden h-0.5 w-full bg-[#FF914D] sm:block" />
          <div className="relative mx-auto grid w-full max-w-3xl grid-cols-1 gap-6 px-5 sm:grid-cols-2 sm:gap-8 sm:px-8">
            {section.items.map((m) => (
              <a key={m.href} href={m.href} target="_blank" rel="noopener noreferrer" className="block overflow-hidden rounded-3xl shadow-lg transition-transform hover:-translate-y-1">
                <Image src={m.image} alt={m.imageAlt} width={700} height={745} sizes="(min-width:640px) 340px, 100vw" className="h-auto w-full" />
              </a>
            ))}
          </div>
        </section>
      )

    /* Dark wave group */
    case "darkGroup":
      return (
        <div id={section.id} className="relative mt-10 bg-linear-to-b from-[#33304A] via-[#67618C] via-55% to-[#F5EFE4]">
          <svg aria-hidden viewBox="0 0 1440 160" preserveAspectRatio="none" className="absolute -top-px left-0 block h-20 w-full sm:h-32">
            <path d="M0 0 H1440 V40 C1100 40 900 150 520 150 C260 150 120 90 0 40 Z" fill={C.orange} />
            <path d="M0 0 H1440 V40 C1100 40 900 120 520 120 C260 120 120 60 0 10 Z" fill={C.cream} />
          </svg>
          <span aria-hidden className="absolute -top-6 right-0 hidden h-32 w-16 rounded-l-full bg-[#FF914D] sm:block" />
          <div className="pt-16 sm:pt-24">
            {section.sections.map((s) => (
              <Block key={s.id} section={s} onDark />
            ))}
          </div>
        </div>
      )

    case "team":
      if (section.members.length === 0) return null // hidden until real names are added
      return (
        <Shell section={section} onDark={onDark}>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {section.members.map((m) => (
              <div key={m.name} className="rounded-3xl bg-[#F8C9A8] p-6">
                <h3 className="text-lg font-semibold text-[#67618C]">{m.name}</h3>
                <p className="mt-1 text-[#67618C]">{m.detail}</p>
              </div>
            ))}
          </div>
        </Shell>
      )

    case "reviews":
      if (section.reviews.length === 0) return null // hidden until real reviews are added
      return (
        <Shell section={section} onDark={onDark}>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {section.reviews.map((r) => (
              <figure key={r.name} className="rounded-3xl bg-[#F8C9A8] p-6">
                <blockquote className="text-[15px] leading-6 text-[#67618C]">&ldquo;{r.text}&rdquo;</blockquote>
                <figcaption className="mt-3 font-semibold text-[#67618C]">{r.name}</figcaption>
              </figure>
            ))}
          </div>
        </Shell>
      )

    case "clinics":
      return (
        <Shell section={section} onDark={onDark}>
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
            {CLINICS.map((c) => (
              <div key={c.name} className="flex flex-col rounded-3xl bg-[#F8C9A8] p-8">
                <h3 className="text-lg font-semibold text-[#67618C]">{c.name}</h3>
                <p className="mt-6 text-lg leading-7 text-[#67618C]">{c.address}</p>
                <p className="text-lg font-semibold text-[#67618C]">{c.timings}</p>
                <a
                  href={c.map}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-6 inline-flex items-center gap-1 self-start text-lg text-[#67618C] transition-colors hover:text-[#FF914D]"
                >
                  Get directions <FiChevronRight aria-hidden />
                </a>
              </div>
            ))}
          </div>
        </Shell>
      )

    case "faq":
      return (
        <Shell section={section} onDark={onDark}>
          <div className="space-y-4">
            {section.items.map((f, i) => (
              <details key={f.q} open={i === 0} className="group rounded-3xl bg-[#F9DCC7] px-6 py-5 sm:px-8">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4">
                  <h3 className="text-base font-semibold text-[#67618C] sm:text-lg">{f.q}</h3>
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#67618C] text-white transition-transform group-open:rotate-90">
                    <FiChevronRight aria-hidden />
                  </span>
                </summary>
                <p className="mt-3 text-[15px] leading-7 text-[#67618C]">
                  <RichText text={f.a} />
                </p>
              </details>
            ))}
          </div>
        </Shell>
      )
  }
}

/** Standard section wrapper: spacing, optional edge dot, two-tone heading. */
function Shell({ section, onDark, children }: { section: Extract<Section, { heading: Heading }>; onDark: boolean; children: ReactNode }) {
  return (
    <section id={section.id} className="relative py-14 sm:py-16">
      {section.decor && <EdgeDot side={section.decor} />}
      <div className={wrap}>
        <SectionHead heading={section.heading} intro={section.intro} onDark={onDark} />
        {children}
      </div>
    </section>
  )
}

/* ---------- page ---------- */
export default function ServicePage({ data }: { data: ServicePageData }) {
  const orange = data.hero.theme === "orange"
  return (
    <div className="overflow-x-hidden bg-[#F5EFE4]">
      {/* Hero */}
      <section className="relative pb-10 pt-24 sm:pt-28">
        {/* big background circle + outline ring */}
        <div aria-hidden className="pointer-events-none absolute -right-44 top-20 hidden h-[540px] w-[540px] lg:block">
          <span className="absolute inset-0 -translate-x-3 rounded-full border border-[#FF914D]" />
          <span
            className="absolute inset-0 rounded-full"
            style={{
              background: orange
                ? `linear-gradient(200deg, ${C.peach} 0%, ${C.orange} 70%)`
                : `linear-gradient(200deg, #D3CFD6 0%, ${C.purple} 75%)`,
            }}
          />
        </div>

        <div className={`${wrap} relative`}>
          <nav aria-label="Breadcrumb" className="mb-8">
            <ol className="flex flex-wrap items-center gap-1 text-xs text-[#67618C]/80">
              <li><Link href="/" className="hover:text-[#FF914D]">Home</Link></li>
              <li aria-hidden>›</li>
              <li><Link href="/physiotherapy/" className="hover:text-[#FF914D]">Services</Link></li>
              <li aria-hidden>›</li>
              <li aria-current="page" className="font-medium text-[#67618C]">{data.breadcrumb}</li>
            </ol>
          </nav>

          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-[1.15fr_1fr]">
            <div>
              <h1 className="font-medium leading-[1.2] text-[#67618C]">
                {data.hero.heading.accent && data.hero.heading.accentPosition !== "after" && (
                  <span className="block text-[clamp(1.5rem,3.2vw,2.1rem)] font-normal text-[#FF914D]">{data.hero.heading.accent}</span>
                )}{" "}
                <span className="block text-[clamp(2rem,4.4vw,2.6rem)]">{data.hero.heading.text}</span>{" "}
                {data.hero.heading.accent && data.hero.heading.accentPosition === "after" && (
                  <span className="mt-2 block text-[clamp(1.5rem,3.2vw,2.1rem)] font-normal text-[#FF914D]">{data.hero.heading.accent}</span>
                )}
              </h1>
              <p className="mt-6 max-w-md text-base leading-7 text-[#67618C]">
                <RichText text={data.hero.intro} />
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link
                  href={BOOK_URL}
                  className="inline-flex items-center justify-center rounded-full bg-[#FF914D] px-6 py-3 font-medium text-white shadow-md transition-colors hover:bg-[#67618C]"
                >
                  Book a Consultation
                </Link>
                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-[#67618C] px-6 py-3 font-medium text-[#67618C] transition-colors hover:bg-[#67618C] hover:text-white"
                >
                  <FaWhatsapp aria-hidden /> WhatsApp Us
                </a>
              </div>
              <div className="mt-12">
                <DotRow />
              </div>
            </div>

            <div className="relative mx-auto w-full max-w-sm lg:max-w-[390px]">
              <div className="relative aspect-square overflow-hidden rounded-full shadow-xl">
                <Image src={data.hero.image} alt={data.hero.imageAlt} fill priority sizes="(min-width:1024px) 390px, 90vw" className="object-cover" style={{ objectPosition: data.hero.imagePosition }} />
              </div>
              <span
                aria-hidden
                className="absolute right-2 top-0 h-16 w-16 rounded-full sm:h-20 sm:w-20"
                style={{ background: orange ? C.purple : C.orange }}
              />
            </div>
          </div>
        </div>
      </section>

      {data.sections.map((s) => (
        <Block key={s.id} section={s} />
      ))}

      {/* Final CTA */}
      <section className="px-5 pb-16 pt-6 sm:px-8">
        <div className="mx-auto max-w-6xl rounded-[2.5rem] bg-linear-to-br from-[#67618C] to-[#33304A] px-6 py-12 text-center sm:px-12">
          <h2 className="mx-auto max-w-3xl text-[clamp(1.5rem,3.4vw,2.3rem)] font-medium leading-tight text-white">{data.cta.heading}</h2>
          <p className="mx-auto mt-4 max-w-2xl text-base leading-7 text-white/90">
            <RichText text={data.cta.body} onDark />
          </p>
          {data.cta.bullets && (
            <ul className="mx-auto mt-4 max-w-md space-y-1 text-left text-base text-white/90 sm:text-center">
              {data.cta.bullets.map((b) => (
                <li key={b}>
                  <span className="text-[#FF914D]">✓</span> {b}
                </li>
              ))}
            </ul>
          )}
          {data.cta.footer && (
            <p className="mx-auto mt-4 max-w-2xl text-base leading-7 text-white/90">
              <RichText text={data.cta.footer} onDark />
            </p>
          )}
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link
              href={BOOK_URL}
              className="inline-flex items-center justify-center rounded-full bg-[#FF914D] px-7 py-3 font-medium text-white shadow-md transition-colors hover:bg-white hover:text-[#67618C]"
            >
              Book a Consultation
            </Link>
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-white/70 px-7 py-3 font-medium text-white transition-colors hover:bg-white hover:text-[#67618C]"
            >
              <FaWhatsapp aria-hidden /> WhatsApp Us
            </a>
          </div>
        </div>
      </section>
    </div>
  )
}

import type { ServicePageData } from "./types"
import { SERVICE_PATHS as P } from "./paths"

const IMG = "/service-pages"

export const muscleStrainPage: ServicePageData = {
  path: P.muscleStrain,
  metaTitle: "Physiotherapy for Muscle Strain in Gurgaon | KinetiQ",
  metaDescription:
    "Get advance physiotherapy for muscle strain in Gurgaon at KinetiQ. Receive personalised treatment, guided exercises and rehabilitation to relieve pain and restore mobility.",
  keywords: [
    "physiotherapy for muscle strain",
    "muscle strain treatment Gurgaon",
    "pulled muscle treatment Gurgaon",
    "muscle strain recovery time",
    "muscle strain grades",
    "physiotherapy for muscle strain at home",
  ],
  ogImage: `${IMG}/og-muscle-strain.jpg`,
  breadcrumb: "Muscle Strain Physiotherapy",
  serviceName: "Physiotherapy for Muscle Strain",
  hero: {
    heading: { accent: "Physiotherapy for", text: "Muscle Strain in Gurgaon" },
    intro:
      "Pulled a muscle and it won't settle? We offer physiotherapy for muscle strain at two Gurgaon clinics, with hands-on care and advanced treatment.",
    image: `${IMG}/muscle-hero.avif`,
    imageAlt: "Physiotherapist assessing a patient's neck muscles at KinetiQ Physiotherapy, Gurgaon",
    imagePosition: "22% 40%",
    theme: "purple",
  },
  sections: [
    {
      kind: "intro",
      id: "what-is-muscle-strain",
      heading: { text: "What Is a Muscle Strain?" },
      body: "A muscle strain is a stretch or tear in the muscle fibres, usually from sudden load or overuse. It causes pain, swelling and weakness. Physiotherapy for muscle strain speeds up healing and lowers your risk of injuring the same muscle again.",
      image: `${IMG}/muscle-what-is.avif`,
      imageAlt: "Illustration of muscle strain pain in the upper back and neck",
      box: {
        title: "Typical Muscle Strain Recovery Time",
        bullets: ["Grade 1: 1 to 3 weeks", "Grade 2: 3 to 8 weeks", "Grade 3: 3 months or more"],
      },
    },
    {
      kind: "arches",
      id: "muscle-strain-grades",
      decor: "right",
      heading: { accent: "Muscle Strain Grades:", text: "Mild, Moderate and Severe" },
      intro: "Grades describe how much of the muscle has torn. Your physio confirms yours at the first visit.",
      items: [
        { title: "Grade 1", body: "You've overstretched the muscle and torn only a few fibres. You can usually walk, but it feels tight and sore." },
        { title: "Grade 2", body: "The muscle is partly torn. You'll notice swelling, bruising and a clear drop in strength." },
        { title: "Grade 3", body: "The muscle has torn completely. You may feel a pop, lose function and need an urgent review." },
      ],
    },
    {
      kind: "columns",
      id: "symptoms-and-causes",
      heading: { text: "Symptoms and Causes of Muscle Strain" },
      intro: "A strain rarely feels subtle. Most people notice one or more of these:",
      items: [
        {
          title: "Symptoms",
          bullets: ["Pain that sharpens when you use the muscle", "Swelling and bruising", "Stiffness or cramping", "Weakness"],
        },
        {
          title: "Common causes",
          bullets: ["Sudden load, like sprinting or lifting", "Skipping your warm-up", "Overuse and fatigue"],
        },
        { title: "Commonly affected muscles", bullets: ["Hamstring", "Calf", "Lower back", "Shoulder", "Groin"] },
      ],
    },
    {
      kind: "banner",
      id: "muscle-strain-banner",
      image: `${IMG}/muscle-banner.avif`,
      imageAlt: "Man holding his thigh after a hamstring and calf muscle strain during exercise",
    },
    {
      kind: "iconSteps",
      tone: "peach",
      id: "treatment-plan",
      heading: { accent: "How KinetiQ Physiotherapy Delivers", text: "Muscle Strain Treatment" },
      intro: "Our physiotherapy for muscle strain follows four steps. We build every plan around your muscle, your grade and your goals.",
      items: [
        { title: "Assessment", body: "We grade your strain and work out why it happened.", icon: "target" },
        { title: "Pain and swelling relief", body: "We use practical care and targeted modalities to heal the pain.", icon: "knee" },
        { title: "Strength and mobility", body: "We load the muscle gradually, so it gets stronger without a setback.", icon: "muscle" },
        {
          title: "Return to activity",
          body: `We clear you for work or sport and build a plan that keeps the strain from coming back. Athletes can also see our [sports physiotherapist](${P.sports}) team for return-to-play rehab.`,
          icon: "runner",
        },
      ],
    },
    {
      kind: "quad",
      tone: "dark",
      id: "treatments",
      heading: { accent: "Pulled Muscle Treatment:", text: "Therapies We Use" },
      intro: "Not every strain needs every therapy. We choose what fits your grade and your goals, and we tell you why.",
      items: [
        {
          title: "Shockwave Therapy",
          body: "Relieves tendon and long-standing pain.",
          image: `${IMG}/muscle-shockwave.avif`,
          imageAlt: "Shockwave therapy applied to a patient's arm",
        },
        {
          title: "Class IV Laser Therapy",
          body: "Reaches deep tissue to support healing.",
          image: `${IMG}/muscle-laser.avif`,
          imageAlt: "Physiotherapist giving Class IV laser therapy at KinetiQ",
        },
        {
          title: "Dry Needling",
          body: "Releases the trigger points that keep a muscle tight.",
          image: `${IMG}/muscle-dry-needling.avif`,
          imageAlt: "Dry needling treatment on a tight muscle",
        },
        {
          title: "Cupping Therapy",
          body: `Eases tension and supports recovery. Read more about [cupping therapy](${P.cupping}).`,
          image: `${IMG}/muscle-cupping.avif`,
          imageAlt: "Cupping therapy cups placed on a patient's back",
        },
      ],
    },
    {
      kind: "darkGroup",
      id: "when-to-see-and-prevention",
      sections: [
        {
          kind: "circles",
          tone: "lavender",
          id: "when-to-see-a-physio",
          heading: { text: "When to See a Physiotherapist", accent: "for Muscle Strain", accentPosition: "after" },
          intro: "Mild strains often settle on their own. Book physiotherapy for muscle strain if any of these sound like you.",
          items: [
            { title: "Pain beyond a few days", body: "If it hasn't eased after three to five days, book an assessment." },
            {
              title: "Cannot bear weight or move",
              body: "Get it checked the same day, before any physiotherapy for muscle strain begins. A complete tear needs urgent review.",
            },
            { title: "Repeated strain in the same muscle", body: "Repeat injuries point to a weakness we can find and fix." },
          ],
        },
        {
          kind: "pillList",
          id: "prevention",
          heading: { text: "How to Prevent Muscle Strains" },
          intro: "Our physiotherapy for muscle strain includes a prevention routine you can follow at home. Here's what it covers.",
          image: `${IMG}/muscle-prevention.avif`,
          imageAlt: "Physiotherapist checking a patient's shoulder muscle",
          items: [
            { title: "Warm up", body: "Spend five to ten minutes on light movement before you train." },
            { title: "Build strength", body: "A stronger muscle copes better with sudden load." },
            { title: "Manage training load", body: "Raise your intensity bit by bit." },
            { title: "Recover well", body: "Sleep well, drink water and take rest days." },
          ],
        },
      ],
    },
    {
      kind: "reviews",
      id: "reviews",
      heading: { text: "What Patients Say About Muscle Strain Physiotherapy at KinetiQ" },
      // TODO: add 3 real Google reviews — section stays hidden while this is empty
      reviews: [],
    },
    {
      kind: "clinics",
      id: "clinics",
      heading: { text: "Book Muscle Strain Physiotherapy", accent: "at Our Gurgaon Clinics", accentPosition: "after" },
      intro: "Pick a KinetiQ Physiotherapy clinic that is nearest to your home or office.",
    },
    {
      kind: "faq",
      id: "faq",
      heading: { text: "Frequently Asked Questions About Muscle Strain Physiotherapy" },
      items: [
        {
          q: "How long does a muscle strain take to heal?",
          a: "Mild strains heal in one to three weeks, moderate ones in three to eight weeks, and severe tears can take three months or more. Your muscle, your age and how soon you start physiotherapy for muscle strain all affect the timeline. We give you a realistic estimate after your first assessment.",
        },
        {
          q: "Should I rest or keep moving a strained muscle?",
          a: "Rest it for the first day or two, then add gentle movement. Long rest weakens the muscle and slows healing. Stop anything that sharpens the pain. We show you which movements are safe at each stage and when to build the load.",
        },
        {
          q: "Can physiotherapy help a torn muscle?",
          a: "Physiotherapy helps most partial tears, meaning grade 1 and 2, through guided rehab and treatments like shockwave, laser or dry needling. A complete grade 3 tear needs a surgeon's opinion first. After that, we work alongside your doctor on your rehab.",
        },
        {
          q: "How many sessions will I need?",
          a: "Most grade 1 strains settle within three to six sessions. Grade 2 injuries usually need eight to twelve, spread over several weeks. The count depends on the muscle, the severity and your sport. We set a plan after your assessment and review it as you improve.",
        },
        {
          q: "Do you offer physiotherapy for muscle strain at home?",
          a: "Home visits are available at some of the Gurgaon sectors. Contact us or message us on WhatsApp with your sector and the injured area, and we'll confirm a time. Your therapist will tell you if any treatment needs a clinic visit.",
        },
      ],
    },
  ],
  cta: {
    heading: "Book Your Muscle Strain Physiotherapy Consultation in Gurgaon Today",
    body: "Tell us where it hurts and we'll find you a slot. Our physiotherapy for muscle strain starts with a full assessment, so you leave with a clear plan. [Contact us](/contact/) or message us on WhatsApp.",
  },
}

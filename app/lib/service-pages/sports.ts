import type { ServicePageData } from "./types"
import { SERVICE_PATHS as P } from "./paths"
import { CLINICS } from "./clinics"

const IMG = "/service-pages"

export const sportsPage: ServicePageData = {
  path: P.sports,
  metaTitle: "Best Sports Physiotherapist in Gurgaon | KinetiQ",
  metaDescription:
    "Sports physiotherapist in Gurgaon at KinetiQ offers expert injury rehabilitation, strength training and personalised recovery plans to help you return to sport.",
  keywords: [
    "best sports physiotherapist in Gurgaon",
    "sports physiotherapist in Gurgaon",
    "sports injury treatment Gurgaon",
    "sports physiotherapy Gurgaon",
    "return to play rehab",
    "sports physiotherapy near me",
  ],
  ogImage: `${IMG}/og-sports-physiotherapist.jpg`,
  breadcrumb: "Sports Physiotherapist",
  serviceName: "Sports Physiotherapy",
  hero: {
    heading: { text: "Best Sports Physiotherapist in Gurgaon", accent: "Golf Course Road & Sector 65", accentPosition: "after" },
    intro:
      "A sprained ankle, a sore hamstring, a shoulder that won't let you throw. Whatever pulled you out of your sport, we at KinetiQ Physiotherapy will help you move well again and get back to playing.",
    image: `${IMG}/sports-hero.avif`,
    imageAlt: "Sports physiotherapist assessing an athlete's knee at KinetiQ Physiotherapy, Gurgaon",
    theme: "orange",
  },
  sections: [
    {
      kind: "maps",
      id: "locations",
      items: [
        {
          image: `${IMG}/sports-map-golf-course.avif`,
          imageAlt: "Map of KinetiQ Physiotherapy, Golf Course Road, DLF Phase 1, Sector 27, Gurugram",
          href: CLINICS[0].map,
        },
        {
          image: `${IMG}/sports-map-sector-65.avif`,
          imageAlt: "Map of KinetiQ Physiotherapy, AIPL Joy Central Mall, Sector 65, Gurugram",
          href: CLINICS[1].map,
        },
      ],
    },
    // TODO: "Why Athletes Trust KinetiQ Physiotherapy" (numbers) section — add once the real Google rating,
    // patients treated and number of sports physios are confirmed.
    {
      kind: "photoBands",
      id: "why-kinetiq",
      heading: { accent: "Why Athletes Choose the", text: "Best Sports Physiotherapist in Gurgaon" },
      intro: "Choosing the best sports physiotherapist in Gurgaon comes down to a few things. Here's what you get with us.",
      items: [
        {
          title: "Sports-focused clinicians",
          body: "Our physios treat athletes all week. They know how a sprint, a serve or a swing loads your body, so your plan fits your sport and your calendar.",
          image: `${IMG}/sports-why-clinicians.avif`,
          imageAlt: "Sports physiotherapist consulting an athlete at KinetiQ",
        },
        {
          title: "Return-to-play focus",
          body: "Feeling better isn't the finish line. We keep working with you until you can train and compete without holding back.",
          image: `${IMG}/sports-why-return.avif`,
          imageAlt: "Athlete doing a calf strength exercise with a physiotherapist",
        },
        {
          title: "Advanced technology",
          body: "We use Shockwave, Class IV laser and EMG to find out what's wrong and speed up healing.",
          image: `${IMG}/sports-why-technology.avif`,
          imageAlt: "Shockwave therapy on a patient's shoulder",
        },
        {
          title: "Two convenient centres",
          body: "Pick DLF Phase 1 or Sector 65, whichever is easier for you to reach.",
          image: `${IMG}/sports-why-centres.avif`,
          imageAlt: "Rehab and strength training area at a KinetiQ Physiotherapy centre",
        },
      ],
    },
    {
      kind: "iconSteps",
      tone: "peach",
      id: "injuries",
      decor: "right",
      heading: { accent: "Sports Injury Treatment in Gurgaon:", text: "Injuries We Treat" },
      intro: "If your sport hurt you, we've probably treated it before. Our sports injury physiotherapy in Gurgaon covers these common problems.",
      items: [
        { title: "ACL and ligament injuries", body: "We plan your rehab before surgery if you need it, and stay with you through every stage after.", icon: "knee" },
        { title: "Ankle sprains", body: "We bring the swelling down, rebuild your balance and make sure your ankle stops rolling.", icon: "foot" },
        {
          title: "Hamstring strains",
          body: `A pulled hamstring can drag on for weeks if you rush it. Read more about our [muscle strain physiotherapy](${P.muscleStrain}) and how we treat it.`,
          icon: "leg",
        },
        { title: "Runner's knee", body: "We find out why your knee hurts, which is often your hips, feet or running form, and fix that.", icon: "runner" },
        { title: "Tennis and golfer's elbow", body: "We settle the pain and rebuild your grip so you can swing again.", icon: "elbow" },
        { title: "Shoulder injuries", body: "Throwing, swimming or lifting overhead? We help you get your full movement and power back.", icon: "shoulder" },
      ],
    },
    {
      kind: "numberPills",
      tone: "dark",
      id: "return-to-play",
      heading: { text: "Our Return-to-Play Programme" },
      intro: "A good plan starts at your first session and ends when you're back on the pitch. Ours has four stages.",
      items: [
        { title: "Injury management", body: "First, we calm things down. We manage your pain and swelling and tell you what you can still do." },
        {
          title: "Rehabilitation",
          body: `Next, hands-on treatment and strengthening exercises rebuild your strength and movement. When it helps, we add recovery tools like [cupping therapy](${P.cupping}).`,
        },
        { title: "Sport-specific training", body: "Then we practise the moves your sport asks for: sprinting, cutting, swinging, landing." },
        { title: "Performance and prevention", body: "Finally, we find the weak spots behind your injury and fix them, so it doesn't come back." },
      ],
    },
    {
      kind: "quad",
      tone: "peach",
      id: "who-we-work-with",
      decor: "left",
      heading: { text: "Sports Physiotherapy in Gurgaon", accent: "for Every Athlete", accentPosition: "after" },
      intro: "You don't have to be a pro to need the best sports physiotherapist in Gurgaon. We work with anyone who plays.",
      items: [
        {
          title: "Professional athletes",
          body: "Quick, precise rehab that protects your season and your career.",
          image: `${IMG}/sports-athletes-pro.avif`,
          imageAlt: "Professional athlete strength training at KinetiQ",
        },
        {
          title: "Gym-goers and runners",
          body: "We help you get past the nagging pain and plateaus that hold your training back.",
          image: `${IMG}/sports-athletes-gym.avif`,
          imageAlt: "Physiotherapist guiding a resistance band exercise for a gym-goer",
        },
        {
          title: "Schools and academies",
          body: "Safe recovery and smart injury prevention for young players.",
          image: `${IMG}/sports-athletes-schools.avif`,
          imageAlt: "Young football players at an academy match",
        },
        {
          title: "Corporate sports teams",
          body: "Support for your weekend league or company tournament.",
          image: `${IMG}/sports-athletes-corporate.avif`,
          imageAlt: "Physiotherapist helping a working professional with a shoulder stretch",
        },
      ],
    },
    {
      kind: "shields",
      id: "technology",
      decor: "right",
      heading: { text: "Sports Physiotherapy Technology at KinetiQ" },
      intro: "Here are the tools we use for sports injury treatment in Gurgaon, and what each one does for you.",
      items: [
        {
          title: "Shockwave Therapy",
          body: "Sound waves target stubborn tendon pain and long-running aches and help the area heal.",
          image: `${IMG}/sports-tech-shockwave.avif`,
          imageAlt: "Shockwave therapy device used on a patient's arm",
        },
        {
          title: "Class IV Laser Therapy",
          body: "Deep-reaching light that eases pain and swelling and helps damaged tissue repair.",
          image: `${IMG}/sports-tech-laser.avif`,
          imageAlt: "Class IV laser therapy applied to a knee",
        },
        {
          title: "EMG Biofeedback",
          body: "Sensors show how your muscles are firing, so we can retrain the weak ones.",
          image: `${IMG}/sports-tech-emg.avif`,
          imageAlt: "EMG biofeedback sensors showing muscle activity on a laptop",
        },
        {
          title: "Dry Needling",
          body: "Thin needles release tight spots in your muscles and ease the ache.",
          image: `${IMG}/sports-tech-dry-needling.avif`,
          imageAlt: "Dry needling treatment on the upper back",
        },
      ],
    },
    {
      kind: "team",
      id: "our-team",
      heading: { text: "Meet Our Sports Physiotherapists" },
      intro: "Before you book the best sports physiotherapist in Gurgaon, you should know who you'll meet. Here's our team.",
      // TODO: add real names, e.g. { name: "Dr. ___ (PT)", detail: "MPT Sports · 8 years" } — hidden while empty
      members: [],
    },
    {
      kind: "reviews",
      id: "reviews",
      heading: { text: "What Athletes Say About Our Sports Physiotherapy" },
      // TODO: add 3 real Google reviews — hidden while empty
      reviews: [],
    },
    {
      kind: "clinics",
      id: "clinics",
      heading: { text: "Sports Physiotherapy Near Me?", accent: "Visit Our Clinics in Gurgaon", accentPosition: "after" },
      intro: "Our two centres put the best sports physiotherapist in Gurgaon close to where you live or work.",
    },
    {
      kind: "faq",
      id: "faq",
      heading: { text: "Frequently Asked Questions About Sports Physiotherapy in Gurgaon" },
      items: [
        {
          q: "When should I see a sports physiotherapist?",
          a: "See a sports physiotherapist if pain hasn't eased after a few days, if the area is swollen or bruised, or if you can't put weight on it or move it properly. Book in too if the same injury keeps coming back. The sooner we assess it, the sooner you recover.",
        },
        {
          q: "How long is recovery from a sports injury?",
          a: "It depends on the injury. Mild sprains and strains usually settle in two to six weeks. Moderate tears can take six to twelve weeks. Ligament injuries such as an ACL tear take several months. After your first assessment, we'll give you a realistic timeline for your own injury.",
        },
        {
          q: "Do you work with athletes and academies?",
          a: "Yes. We treat professional athletes, gym-goers, runners, school and academy players and corporate sports teams. We can plan rehab for one player or support a whole squad. At KinetiQ Physiotherapy, we focus on getting players back safely and keeping them injury-free. Contact us to talk about your team.",
        },
        {
          q: "Can you help me return to sport after surgery?",
          a: "Yes. We guide you through each stage after surgery, from your first gentle movements to strength work and sport-specific drills. We follow your surgeon's protocol. Before we clear you to play, we test your strength, balance and movement, which lowers your chance of getting hurt again.",
        },
        {
          q: "Who is the best sports physiotherapist in Gurgaon?",
          a: "The best sports physiotherapist in Gurgaon is one with sports-specific training who uses proven treatments and plans for your return to play, not just pain relief. KinetiQ Physiotherapy offers that at two centres, DLF Phase 1 and Sector 65, with Shockwave, Class IV laser and EMG.",
        },
      ],
    },
  ],
  cta: {
    heading: "Book Your Sports Physiotherapy Consultation in Gurgaon Today",
    body: "Ready to work with the best sports physiotherapist in Gurgaon? Book a consultation and here's what happens:",
    bullets: [
      "We find out exactly what's wrong",
      "We build a plan around your sport and your calendar",
      "You leave with a clear timeline for getting back to play",
    ],
    footer: "Got a question first? [Contact us](/contact/) or send us a WhatsApp message.",
  },
}

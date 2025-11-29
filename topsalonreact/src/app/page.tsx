import Image from "next/image";
import Link from "next/link";

import { BentoGrid, type BentoMediaItem } from "@/components/mvpblocks/bento-grid-1";
import { CrestIcon } from "@/components/crest-icon";
import { Container, Section, SectionHeader } from "@/components/layout/section";
import { TopSalonNavbar } from "@/components/top-salon-navbar";
import { TestimonialsMarquee, type Testimonial } from "@/components/testimonials-marquee";

const galleryMedia: BentoMediaItem[] = [
  {
    id: 1,
    kind: "image",
    title: "Low skin fade",
    description: "Clipper-over-comb blend with razor-detailed neckline and matte finish.",
    src: "/TopSalonMedia/TopSalonPics/734x740.png",
    alt: "Fresh low skin fade haircut",
    span: "lg:col-start-1 lg:col-span-2 lg:row-start-1 lg:row-span-1",
  },
  {
    id: 2,
    kind: "image",
    title: "Precision taper",
    description: "Temple taper that keeps natural movement while tightening edges.",
    src: "/TopSalonMedia/TopSalonPics/839x842.jpg",
    alt: "Temple taper haircut",
    span: "lg:col-start-1 lg:col-span-2 lg:row-start-2 lg:row-span-1",
    cardStyle: { aspectRatio: "839 / 842" },
  },
  {
    id: 3,
    kind: "video",
    title: "Studio reel",
    description: "Evening rush captured in motion — fades, shaves, and chair banter.",
    src: "/TopSalonMedia/TopSalonVids/vid.mp4",
    alt: "TopSalon transformation video reel",
    fit: "cover",
    span: "sm:col-span-6 lg:col-start-4 lg:col-span-3 lg:row-start-2 lg:row-span-2",
    cardStyle: { aspectRatio: "2517 / 3368" },
  },
  {
    id: 10,
    kind: "image",
    title: "",
    description: "",
    src: "/TopSalonMedia/TopSalonPics/LogotopSalongBB.jpg",
    alt: "TopSalon mark",
    fit: "contain",
    mediaClassName: "-rotate-90 origin-center scale-[3]",
    containerClassName: "bg-transparent h-full flex items-center justify-center",
    overlay: false,
    span: "hidden sm:block lg:col-start-3 lg:col-span-1 lg:row-start-2 lg:row-span-2",
    cardStyle: { height: "100%" },
  },
  {
    id: 4,
    kind: "image",
    title: "Curl refresh",
    description: "Hydrated curls diffused with a feathered fade to keep volume intact.",
    src: "/TopSalonMedia/TopSalonPics/609x589.jpg",
    alt: "Curly hairstyle after refresh",
    span: "lg:col-start-1 lg:col-span-2 lg:row-start-3 lg:row-span-1",
    cardStyle: { aspectRatio: "609 / 589" },
  },
  {
    id: 5,
    kind: "image",
    title: "Clipper etching",
    description: "Freehand pattern balanced with a clean shadow fade through the sides.",
    src: "/TopSalonMedia/TopSalonPics/614x627.jpg",
    alt: "Clipper design etched into fade",
    span: "lg:col-start-1 lg:col-span-2 lg:row-start-4 lg:row-span-1",
  },
  {
    id: 6,
    kind: "image",
    title: "Classic shear work",
    description: "Shear-only restyle that lightens the crown without losing structure.",
    src: "/TopSalonMedia/TopSalonPics/648x617.jpg",
    alt: "Classic scissor cut",
    span: "lg:col-start-3 lg:col-span-2 lg:row-start-1 lg:row-span-1",
  },
  {
    id: 7,
    kind: "image",
    title: "Hot towel finish",
    description: "Rosemary tonic and chilled stone closure for crisp straight-razor work.",
    src: "/TopSalonMedia/TopSalonPics/986x923.jpg",
    alt: "Hot towel finish with shaving accessories",
    span: "lg:col-start-5 lg:col-span-2 lg:row-start-1 lg:row-span-1",
  },
  {
    id: 8,
    kind: "image",
    title: "Line-up polish",
    description: "Razor-defined lineup balanced with a soft beard transition.",
    src: "/TopSalonMedia/TopSalonPics/722x754.jpg",
    alt: "Sharp hairline lineup",
    span: "lg:col-start-3 lg:col-span-2 lg:row-start-4 lg:row-span-1",
  },
  {
    id: 9,
    kind: "image",
    title: "Detail scissors work",
    description: "Point-cut texture with weight removal through the crown.",
    src: "/TopSalonMedia/TopSalonPics/758x775.jpg",
    alt: "Detailed scissor work close-up",
    span: "lg:col-start-5 lg:col-span-2 lg:row-start-4 lg:row-span-1",
  },
];

const offerCategories = [
  {
    id: "asad",
    label: "Herren — Asad",
    tagline: "Founder-led sessions with elevated detailing and limited seats.",
    services: [
      {
        name: "Men's Cut",
        price: "70 €",
        description: "Consultation, wash, precision cut, and styling game plan.",
        duration: "30 min",
      },
      {
        name: "Men's Cut + Beard",
        price: "95 €",
        description: "Signature cut plus beard sculpt, hot towel detail, and finish.",
        duration: "40 min",
      },
      {
        name: "Men's Cut + Eyebrows",
        price: "85 €",
        description: "Cut paired with brow detailing (wax or razor) and style finish.",
        duration: "30 min",
      },
      {
        name: "Eyebrows",
        price: "15 €",
        description: "Brow shape with nose & ear wax touch-up to keep lines sharp.",
        duration: "10 min",
      },
      {
        name: "Full Package",
        price: "110 €",
        description: "Cut, beard, brows, and wax detailing for a complete reset.",
        duration: "45 min",
      },
      {
        name: "XL Full Package",
        price: "155 €",
        description: "Full package plus deep facial cleanse and hot towel ritual.",
        duration: "45 min",
      },
      {
        name: "Hair Cut at Home",
        price: "200 €",
        description: "Oday travels with full kit for an on-location experience.",
        duration: "30 min",
      },
      {
        name: "Men's Color (Highlights)",
        price: "130-160 €",
        description: "Precision foils and streaks to add contrast or brightness.",
        duration: "30 min",
      },
      {
        name: "Men's Color (Full Head)",
        price: "150-180 €",
        description: "Full-head tone work from gray blending to platinum lifts.",
        duration: "30 min",
      },
      {
        name: "Waves / Curls (Half)",
        price: "150 €",
        description: "Half-head perm tailored to length and density.",
        duration: "Timing varies",
      },
      {
        name: "Waves / Curls (Full)",
        price: "150-190 €",
        description: "Full perm service with finish; priced by length and density.",
        duration: "Timing varies",
      },
    ],
  },
  {
    id: "standard",
    label: "Herren — Standard",
    tagline: "Core services from the wider crew with the same sharp standards.",
    services: [
      {
        name: "Men's Cut",
        price: "30 €",
        description: "Consultation, wash, precision cut, and style finish.",
        duration: "30 min",
      },
      {
        name: "Men's Cut + Beard",
        price: "45 €",
        description: "Haircut paired with detailed beard sculpt and finish.",
        duration: "45 min",
      },
      {
        name: "Men's Cut + Eyebrows",
        price: "40 €",
        description: "Cut with brow neat-up (wax or razor) and styling brief.",
        duration: "30 min",
      },
      {
        name: "Full Package",
        price: "50 €",
        description: "Cut, beard, brows, and wax detailing in one session.",
        duration: "45 min",
      },
      {
        name: "Beard",
        price: "30 €",
        description: "Hot towel sculpt, razor edging, and conditioning finish.",
      },
      {
        name: "Eyebrows",
        price: "10 €",
        description: "Brow shaping with wax or razor detail.",
        duration: "10 min",
      },
      {
        name: "Waschen & Stylen",
        price: "10 €",
        description: "Wash, scalp refresh, and finishing style.",
      },
      {
        name: "Men's Color (Full Head)",
        price: "ab 60 €",
        description: "Full-head color work for gray blending or brighter tones.",
        duration: "30 min",
      },
      {
        name: "Men's Color (Highlights)",
        price: "100 €",
        description: "Highlight placement matched to growth pattern.",
        duration: "30 min",
      },
      {
        name: "Waves / Curls (Half)",
        price: "100 €",
        description: "Half-head perm, priced by length and density.",
        duration: "30 min",
      },
      {
        name: "Waves / Curls (Full)",
        price: "130-140 €",
        description: "Full perm session with finish; pricing reflects hair density.",
        duration: "45 min",
      },
      {
        name: "Gesichtsreinigung",
        price: "45 €",
        description: "Deep facial cleanse, exfoliation, and hydration treatment.",
        duration: "30 min",
      },
    ],
  },
];

const testimonialsRow1: Testimonial[] = [
  { name: "Logan P.", quote: "Precision fades paired with zero ego.", stars: 5, source: "Google Reviews" },
  { name: "Eden M.", quote: "Sharpest beard outline I've ever had.", stars: 5, source: "Google Reviews" },
  { name: "Maya L.", quote: "Straight-razor shave is now my ritual.", stars: 5, source: "Google Reviews" },
  { name: "Noah R.", quote: "They actually listen and advise.", stars: 5, source: "Google Reviews" },
  { name: "Ava C.", quote: "Clean fades, chill energy.", stars: 5, source: "Google Reviews" },
  { name: "Leo S.", quote: "Top-tier attention to detail.", stars: 5, source: "Google Reviews" },
  { name: "Nia K.", quote: "Best taper I've had.", stars: 5, source: "Google Reviews" },
  { name: "Omar B.", quote: "On time and on point.", stars: 5, source: "Google Reviews" },
  { name: "Rina T.", quote: "Careful with curls, love it.", stars: 5, source: "Google Reviews" },
  { name: "Theo J.", quote: "Quality cut, consistent.", stars: 5, source: "Google Reviews" },
];

const testimonialsRow2: Testimonial[] = [
  { name: "Ivy G.", quote: "Desk is friendly, stylists are pros.", stars: 5, source: "Google Reviews" },
  { name: "Zane W.", quote: "Walked out feeling sharp.", stars: 5, source: "Google Reviews" },
  { name: "Sofi D.", quote: "Perfect skin fade every time.", stars: 5, source: "Google Reviews" },
  { name: "Milo A.", quote: "Relaxed vibe, precise work.", stars: 5, source: "Google Reviews" },
  { name: "Ari P.", quote: "Detailed, patient, and skilled.", stars: 5, source: "Google Reviews" },
  { name: "Nora V.", quote: "They nailed my brief.", stars: 5, source: "Google Reviews" },
  { name: "Kai F.", quote: "Booking is easy, cut is excellent.", stars: 5, source: "Google Reviews" },
  { name: "Elle R.", quote: "Beard shaping was flawless.", stars: 5, source: "Google Reviews" },
  { name: "Luca H.", quote: "Great with thick hair.", stars: 5, source: "Google Reviews" },
  { name: "Zoe N.", quote: "Full five stars.", stars: 5, source: "Google Reviews" },
];

const owner = {
  name: "Asad A.",
  role: "Founder · Master barber",
  specialty: "Leads advanced fade training and signature wet shaves.",
  image: "/TopSalonMedia/TopSalonPics/profile_asad.png",
};

const team = [
  {
    name: "Amelia Scott",
    role: "Master barber",
    specialty: "skin fade specialist",
  },
  {
    name: "Mateo Rivas",
    role: "Razor artist",
    specialty: "straight-razor virtuoso",
  },
  {
    name: "Noor Alvi",
    role: "Texture lead",
    specialty: "curl pattern expert",
  },
];

const scheduler = [
  {
    label: "Wed",
    date: "18 Sep",
    slots: [
      { time: "12:00", state: "past" as const },
      { time: "13:15", state: "available" as const },
      { time: "14:30", state: "selected" as const },
      { time: "16:00", state: "unavailable" as const },
      { time: "18:15", state: "available" as const },
    ],
  },
  {
    label: "Thu",
    date: "19 Sep",
    slots: [
      { time: "09:30", state: "available" as const },
      { time: "11:45", state: "available" as const },
      { time: "13:30", state: "unavailable" as const },
      { time: "15:00", state: "available" as const },
      { time: "17:20", state: "available" as const },
    ],
  },
  {
    label: "Fri",
    date: "20 Sep",
    slots: [
      { time: "10:15", state: "available" as const },
      { time: "11:00", state: "available" as const },
      { time: "12:45", state: "available" as const },
      { time: "14:15", state: "unavailable" as const },
      { time: "18:00", state: "available" as const },
    ],
  },
];

const hours = [
  { day: "Mon – Thu", time: "09:00 – 19:00" },
  { day: "Fri", time: "09:00 – 21:00" },
  { day: "Sat", time: "08:30 – 18:00" },
  { day: "Sun", time: "Closed" },
];

type SlotState = "available" | "selected" | "unavailable" | "past";

function StarIcon() {
  return (
    <svg
      aria-hidden
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="currentColor"
    >
      <path d="M12 3.6l2.16 5.58 5.84.32-4.44 3.8 1.38 5.7L12 16.98l-4.94 2.02 1.38-5.7-4.44-3.8 5.84-.32z" />
    </svg>
  );
}

const translations = {
  en: {
    nav: { gallery: "Gallery", team: "Team", services: "Services", contact: "Contact", book: "Book Now", toggle: "Deutsch" },
    gallery: {
      eyebrow: "Beyond the slider",
      title: "See the craft from every angle.",
      subtitle: "Scroll the bento grid to meet more real guests, filmed and photographed between appointments.",
    },
    testimonials: {
      title: "Regulars keep us honest.",
      link: "Meet the barbers behind the hype →",
    },
    team: {
      eyebrow: "The crew",
      title: "Barbers who cut with intent.",
      desc: "Each barber specialises in a craft lane so you get mastery, not multitasking.",
      ownerCta: "Reserve time with",
      memberCta: "Ask for",
    },
    services: {
      eyebrow: "Services & Pricing",
      title: "Choose your barber, find your service.",
      subtitle: "Founder-led sessions and crew classics share the same standards: clear consults, clean craft, and take-home guidance.",
    },
    contact: {
      eyebrow: "Visit Us",
      title: "Where blades meet brass.",
      desc: "Drop by our warehouse loft in the Old Market District. Parking is on-site, and we keep fresh espresso on tap.",
      book: "Book before you arrive →",
      directions: "6 minutes from Heuston Station. Enter off Barrow Street; look for the brass placard.",
      mapCta: "Open in Maps",
    },
    footer: {
      eyebrow: "Ready when you are",
      title: "Secure your next brass-level cut.",
      book: "Book your cut",
      whatsapp: "WhatsApp the desk",
    },
  },
  de: {
    nav: { gallery: "Galerie", team: "Team", services: "Leistungen", contact: "Kontakt", book: "Termin buchen", toggle: "English" },
    gallery: {
      eyebrow: "Mehr als ein Slider",
      title: "Sieh das Handwerk aus jedem Blickwinkel.",
      subtitle: "Scrolle durch das Bento-Grid und entdecke echte Gäste – gefilmt und fotografiert zwischen Terminen.",
    },
    testimonials: {
      title: "Stammkunden halten uns ehrlich.",
      link: "Lerne die Barbiere hinter dem Hype kennen →",
    },
    team: {
      eyebrow: "Das Team",
      title: "Barbiere, die mit Intention schneiden.",
      desc: "Jeder Barbier spezialisiert sich auf einen Schwerpunkt – Meisterschaft statt Multitasking.",
      ownerCta: "Termin mit",
      memberCta: "Frage nach",
    },
    services: {
      eyebrow: "Leistungen & Preise",
      title: "Wähle deinen Barber, finde deinen Service.",
      subtitle: "Founder-geführte Termine und Team-Slots mit denselben Standards: klare Beratung, sauberes Handwerk, klare Pflegehinweise.",
    },
    contact: {
      eyebrow: "Besuch uns",
      title: "Wo Klingen auf Brass treffen.",
      desc: "Komm in unser Loft im Herzen Nürnbergs. Parkplätze sind vor Ort, Espresso auch.",
      book: "Buche, bevor du kommst →",
      directions: "6 Minuten vom Hauptbahnhof. Eingang über Färberstraße – halte Ausschau nach dem Brass-Schild.",
      mapCta: "In Maps öffnen",
    },
    footer: {
      eyebrow: "Bereit, wenn du es bist",
      title: "Sichere dir deinen nächsten Cut auf Brass-Level.",
      book: "Termin buchen",
      whatsapp: "WhatsApp an den Desk",
    },
  },
};

export default function Home({ searchParams }: { searchParams?: { lang?: string } }) {
  const lang = searchParams?.lang === "de" ? "de" : "en";
  const t = translations[lang];
  const nextLang = lang === "de" ? "en" : "de";
  const navLinks = [
    { label: t.nav.gallery, href: `#gallery` },
    { label: t.nav.team, href: `#team` },
    { label: t.nav.services, href: `#services` },
    { label: t.nav.contact, href: `#contact` },
  ];

  return (
    <div>
      <TopSalonNavbar
        navLinks={navLinks}
        bookLabel={t.nav.book}
        langToggle={{ href: `/?lang=${nextLang}#home`, label: t.nav.toggle }}
      />

      <main>
        <Section id="home" className="ts-hero-section relative overflow-hidden">
          <div className="ts-hero-grid">
            <div className="ts-hero-left" />
            <div className="ts-hero-right">
              <div className="ts-hero-frame">
                <Image
                  src="/TopSalonMedia/TopSalonPics/986x923.jpg"
                  alt="Fresh cut result"
                  fill
                  className="object-cover"
                  sizes="(min-width: 1024px) 680px, 100vw"
                  priority
                />
              </div>
            </div>
            <div className="ts-hero-wordmark-layer" aria-hidden>
              <div className="ts-hero-wordmark-wrap">
                <div className="ts-hero-wordmark-text">TOPSALON</div>
                <div className="ts-hero-vertical">BARBERSHOP</div>
                <div className="ts-hero-city">IM HERZEN NÜRNBERGS</div>
              </div>
            </div>
          </div>
        </Section>

        <Section
          id="gallery"
          style={{
            background: "linear-gradient(180deg, rgba(var(--obsidian-rgb), 0.75) 0%, rgba(var(--obsidian-rgb), 0.25) 100%)",
          }}
        >
          <Container className="flex flex-col gap-10">
            <SectionHeader
              eyebrow="Beyond the slider"
              title="See the craft from every angle."
              subtitle="Scroll the bento grid to meet more real guests, filmed and photographed between appointments."
              align="left"
            />
            <BentoGrid items={galleryMedia} className="mx-auto w-full max-w-[1120px]" />
          </Container>
        </Section>

        <Section id="testimonials">
          <Container className="flex flex-col gap-6">
            <div className="flex items-end justify-between">
              <div className="flex flex-col gap-2">
                <span className="ts-eyebrow">Social proof</span>
                <h2>Regulars keep us honest.</h2>
              </div>
              <Link href="#team" className="ts-link">
                Meet the barbers behind the hype →
              </Link>
            </div>
            <TestimonialsMarquee row1={testimonialsRow1} row2={testimonialsRow2} duration={48} />
          </Container>
        </Section>

        <Section id="team">
          <Container className="flex flex-col gap-10">
            <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
              <div>
                <span className="ts-eyebrow">The crew</span>
                <h2>Barbers who cut with intent.</h2>
                <p>
                  Each barber specialises in a craft lane so you get mastery, not multitasking.
                </p>
              </div>
              <Link href="#scheduler" className="ts-link">
                Ask for your barber →
              </Link>
            </div>

            <article className="grid gap-6 p-0 lg:grid-cols-[0.35fr_0.65fr] lg:items-center">
              <div
                className="relative w-full"
                style={{ aspectRatio: "3 / 3.8", maxWidth: "360px", width: "100%", margin: "0 auto" }}
              >
                <Image
                  src={owner.image}
                  alt={`${owner.name}, ${owner.role}`}
                  fill
                  className="object-cover"
                  sizes="(min-width: 1024px) 420px, 90vw"
                  priority
                />
              </div>
              <div className="flex flex-col gap-3 lg:pl-6">
                <div className="flex flex-col gap-1">
                  <span className="text-3xl font-semibold text-[var(--text-primary)]" style={{ fontFamily: "var(--font-display)" }}>
                    {owner.name}
                  </span>
                  <span className="text-xs font-semibold uppercase tracking-[0.12em] text-[var(--accent-primary)]">
                    {owner.role}
                  </span>
                </div>
                <p className="text-base text-[var(--text-secondary)]">{owner.specialty}</p>
                <Link href="#scheduler" className="ts-link inline-flex items-center gap-2">
                  Reserve time with {owner.name.split(" ")[0]} →
                </Link>
              </div>
            </article>

            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {team.map((member) => (
                <article
                  key={member.name}
                  className="flex flex-col gap-3"
                >
                  <div className="relative w-full" style={{ aspectRatio: "3 / 3.6" }}>
                    <div className="absolute inset-0" style={{ background: "linear-gradient(140deg, rgba(var(--bone-rgb),0.08), rgba(var(--obsidian-rgb),0.85))" }} />
                    <div className="relative flex h-full flex-col items-center justify-center gap-2 p-6">
                      <span className="ts-eyebrow">{member.role}</span>
                      <span
                        style={{
                          fontFamily: "var(--font-display)",
                          fontSize: "24px",
                          color: "var(--text-primary)",
                        }}
                      >
                        {member.name}
                      </span>
                    </div>
                  </div>
                  <p className="text-sm text-[var(--text-secondary)]">{member.specialty}</p>
                  <Link href="#scheduler" className="ts-link inline-flex items-center gap-2">
                    Ask for {member.name.split(" ")[0]} →
                  </Link>
                </article>
              ))}
            </div>
          </Container>
        </Section>

        <Section id="services">
          <Container className="flex flex-col gap-10">
            <SectionHeader
              eyebrow="Services & Pricing"
              title="Choose your barber, find your service."
              subtitle="Founder-led sessions and crew classics share the same standards: clear consults, clean craft, and take-home guidance."
              align="center"
            />

            <div className="grid gap-10 md:grid-cols-2">
              {offerCategories.map((category) => (
                <article key={category.id} className="flex h-full flex-col gap-4">
                  <header className="flex flex-col gap-2 text-left">
                    <h3 className="m-0 text-2xl font-semibold text-[var(--text-primary)]" style={{ fontFamily: "var(--font-display)" }}>
                      {category.label}
                    </h3>
                    <p className="text-sm text-[var(--text-secondary)]">{category.tagline}</p>
                  </header>

                  <div className="flex flex-col gap-2 border-t border-[rgba(var(--asphalt-rgb),0.7)]">
                    {category.services.map((service, index) => (
                      <div
                        key={`${category.id}-${service.name}-${index}`}
                        className="grid gap-3 border-b border-[rgba(var(--asphalt-rgb),0.5)] py-5 transition hover:bg-[rgba(var(--asphalt-rgb),0.35)] sm:grid-cols-[1fr_auto]"
                      >
                        <div className="flex flex-col gap-2">
                          <div className="flex flex-col gap-1">
                            <h4 className="m-0 text-lg font-semibold text-[var(--text-primary)]" style={{ fontFamily: "var(--font-body)" }}>
                              {service.name}
                            </h4>
                            <p className="text-sm text-[var(--text-secondary)]">{service.description}</p>
                          </div>
                          {service.duration ? (
                            <span className="text-xs uppercase tracking-[0.08em] text-[rgba(var(--fade-rgb),0.8)]">
                              {service.duration}
                            </span>
                          ) : null}
                        </div>
                        <div className="flex items-start justify-start sm:justify-end">
                          <span className="text-xl font-bold text-[var(--accent-primary)]" style={{ fontFamily: "var(--font-body)" }}>
                            {service.price}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </article>
              ))}
            </div>

            <div className="flex justify-center">
              <Link href="#scheduler" className="ts-link">
                Open the scheduler →
              </Link>
            </div>
          </Container>
        </Section>

        <Section id="contact">
          <Container className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
            <div className="flex flex-col gap-5 rounded-[16px] border border-[rgba(var(--bone-rgb),0.08)] bg-[var(--bg-surface)] p-6">
              <div className="flex flex-col gap-2">
                <span className="ts-eyebrow">Visit Us</span>
                <h2>Where blades meet brass.</h2>
                <p>Drop by our warehouse loft in the Old Market District. Parking is on-site, and we keep fresh espresso on tap.</p>
              </div>
              <dl className="grid gap-3 text-sm text-[var(--text-secondary)]">
                <div>
                  <dt className="text-xs font-semibold uppercase tracking-[0.12em] text-[var(--accent-primary)]">Address</dt>
                  <dd className="m-0 text-[var(--text-primary)]">Färberstraße 54, 90402, Nürnberg, Germany</dd>
                </div>
                <div>
                  <dt className="text-xs font-semibold uppercase tracking-[0.12em] text-[var(--accent-primary)]">Contact</dt>
                  <dd className="m-0">
                    <a className="ts-link" href="tel:+35318001234">
                      +353 1 800 1234
                    </a>{" "}
                    ·{" "}
                    <a className="ts-link" href="mailto:hello@topsalon.ie">
                      hello@topsalon.ie
                    </a>
                  </dd>
                </div>
              </dl>
              <div className="flex flex-col gap-2">
                <span className="text-xs font-semibold uppercase tracking-[0.12em] text-[var(--accent-primary)]">Hours</span>
                <ul className="grid gap-2 text-sm text-[var(--text-secondary)]">
                  <li className="grid grid-cols-[1fr_auto]">
                    <span>Mon – Fri</span>
                    <span>10:00 – 20:00</span>
                  </li>
                  <li className="grid grid-cols-[1fr_auto]">
                    <span>Sat</span>
                    <span>10:00 – 19:00</span>
                  </li>
                  <li className="grid grid-cols-[1fr_auto]">
                    <span>Sun</span>
                    <span>Closed</span>
                  </li>
                </ul>
              </div>
              <Link href="#home" className="ts-link">
                Book before you arrive →
              </Link>
            </div>
            <div className="relative overflow-hidden rounded-[16px] border border-[rgba(var(--bone-rgb),0.12)]">
              <div className="absolute inset-0">
                <iframe
                  title="TopSalon location"
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2593.9358444882596!2d11.069183277010334!3d49.44792955903791!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x479f57a835434d4d%3A0xfba938ebd99d6f67!2sTop%20Salon%20-%20N%C3%BCrnberg!5e0!3m2!1sde!2sde!4v1764427541396!5m2!1sde!2sde"
                  style={{ border: 0, width: "100%", height: "100%" }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[rgba(11,11,12,0.35)] to-transparent" />
              <div className="relative flex h-full flex-col justify-between p-6" style={{ minHeight: "300px" }}>
                <div>
                
                </div>
                <Link
                  href="https://maps.google.com/?q=TopSalon"
                  target="_blank"
                  rel="noreferrer"
                  className="ts-cta-secondary"
                  style={{ alignSelf: "flex-start" }}
                >
                  Open in Maps
                </Link>
              </div>
            </div>
          </Container>
        </Section>
      </main>

      <footer className="mt-[-1px] border-t ts-border-default" style={{ background: "rgba(var(--asphalt-rgb), 0.95)" }}>
        <div className="ts-container flex flex-col gap-6 py-12">
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div>
              <span className="ts-eyebrow">Ready when you are</span>
              <h3 style={{ margin: 0 }}>Secure your next brass-level cut.</h3>
            </div>
            <div className="flex flex-wrap gap-4">
              <Link href="#scheduler" className="ts-cta-primary">
                Book your cut
              </Link>
              <a
                href="https://wa.me/35318001234"
                target="_blank"
                rel="noreferrer"
                className="ts-cta-secondary"
              >
                WhatsApp the desk
              </a>
            </div>
          </div>
          <p className="text-sm" style={{ color: "var(--text-secondary)" }}>
            © {new Date().getFullYear()} TopSalon. Crafted with earned swagger — confidence without arrogance.
          </p>
        </div>
      </footer>
    </div>
  );
}

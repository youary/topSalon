import Image from "next/image";
import Link from "next/link";

import { BentoGrid, type BentoMediaItem } from "@/components/mvpblocks/bento-grid-1";
import { CrestIcon } from "@/components/crest-icon";
import { FlipWords } from "@/components/flip-words";
import { TopSalonNavbar } from "@/components/top-salon-navbar";
import { TestimonialsMarquee, type Testimonial } from "@/components/testimonials-marquee";

const navLinks = [
  { label: "Home", href: "#home" },
  { label: "Gallery", href: "#gallery" },
  { label: "Our Offer", href: "#offer" },
  { label: "Team", href: "#team" },
  { label: "Visit", href: "#visit" },
];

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
    cardStyle: { height : "100%" },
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

export default function Home() {
  return (
    <div>
      <TopSalonNavbar navLinks={navLinks} />

      <main>
        <section
          id="home"
          className="ts-section hero-fixed h-screen bg-fixed bg-cover relative flex items-center"
          style={{
            paddingBlockStart: "calc(var(--space-10) / 2)",
            backgroundImage:
              "linear-gradient(180deg, rgba(11,11,12,0.85) 0%, rgba(11,11,12,0.6) 55%, rgba(11,11,12,0.85) 100%), url('/TopSalonMedia/TopSalonPics/neu-oeffnung.jpg')",
            backgroundPosition: "center 450px",
          }}
        >
          <div className="ts-container relative z-10 flex flex-col items-center gap-6 text-center">
            <div className="flex flex-col items-center gap-6">
              <span className="ts-eyebrow">Cuts with character.</span>
              <div className="flex flex-col items-center">
                <h1 className="flex flex-col gap-2 leading-tight text-left">
                  <span className="inline-flex items-baseline gap-2">
                    <span>Choose</span>
                    <FlipWords
                      words={["thoughtful", "grounded", "restful"]}
                      className="tracking-tight text-[var(--accent-primary)]"
                    />
                  </span>
                  <span>barbering that keeps pace with you.</span>
                </h1>
              </div>
              <p className="max-w-2xl">
                Old-world craft. New-school finish. Every appointment begins with a personal consult and ends with a style gameplan you can sustain.
              </p>
              <div className="flex flex-wrap items-center justify-center gap-4">
                <Link href="#scheduler" className="ts-cta-primary">
                  Reserve 14:30 slot
                </Link>
                <Link
                  href="#offer"
                  className="ts-cta-secondary"
                  style={{ borderColor: "rgba(var(--shear-red-rgb), 0.5)" }}
                >
                  Browse our offer
                </Link>
              </div>
              <div className="flex flex-wrap justify-center gap-4 text-sm" style={{ color: "var(--text-secondary)" }}>
                <span className="inline-flex items-center gap-2">
                  <svg
                    aria-hidden
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    style={{ color: "var(--accent-primary)" }}
                  >
                    <path d="M5 12l4 4 10-10" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                  Razor-finish guarantee
                </span>
                <span className="inline-flex items-center gap-2">
                  <svg
                    aria-hidden
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    style={{ color: "var(--accent-primary)" }}
                  >
                    <path d="M4 7h16" />
                    <path d="M4 12h16" />
                    <path d="M4 17h16" />
                  </svg>
                  Tailored aftercare notes
                </span>
              </div>
            </div>
          </div>
        </section>

        <section
          id="gallery"
          className="ts-section"
          style={{
            background: "linear-gradient(180deg, rgba(var(--obsidian-rgb), 0.75) 0%, rgba(var(--obsidian-rgb), 0.25) 100%)",
          }}
        >
          <div className="ts-container flex flex-col gap-10">
            <div className="max-w-3xl space-y-4">
              <span className="ts-eyebrow">Beyond the slider</span>
              <h2>See the craft from every angle.</h2>
              <p>
                Scroll the bento grid to meet more real guests, filmed and photographed between appointments.
              </p>
            </div>
            <BentoGrid items={galleryMedia} className="mx-auto w-full max-w-[1120px]" />
          </div>
        </section>

        <section id="offer" className="ts-section">
          <div className="ts-container flex flex-col gap-10">
            <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
              <div className="flex-1">
                <span className="ts-eyebrow">Our offer</span>
                <h2>Choose the lane that matches your ritual.</h2>
                <p>
                  From founder-led appointments to crew classics, each service keeps consultation, craft, and aftercare front and center.
                </p>
              </div>
              <Link href="#scheduler" className="ts-link">
                Open the scheduler →
              </Link>
            </div>
            <div className="ts-offer-grid">
              {offerCategories.map((category) => (
                <article key={category.id} className="ts-offer-board">
                  <header className="ts-offer-header">
                    <span className="ts-offer-label">{category.label}</span>
                    <p>{category.tagline}</p>
                  </header>
                  <div className="ts-offer-list">
                    {category.services.map((service, index) => (
                      <div key={`${category.id}-${service.name}-${index}`} className="ts-offer-item">
                        <div className="ts-offer-item-copy">
                          <h3>{service.name}</h3>
                          <p>{service.description}</p>
                          {service.duration ? (
                            <span className="ts-offer-duration">{service.duration}</span>
                          ) : null}
                        </div>
                        <div className="ts-offer-price">{service.price}</div>
                      </div>
                    ))}
                  </div>
                  <Link href="#scheduler" className="ts-link ts-offer-cta">
                    Book from this lane →
                  </Link>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="testimonials" className="ts-section">
          <div className="ts-container flex flex-col gap-6">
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
          </div>
        </section>

        <section id="team" className="ts-section">
          <div className="ts-container flex flex-col gap-8">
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
            <div className="flex justify-center">
              <article
                className="ts-card group flex w-full max-w-sm flex-col text-center"
                style={{ padding: 0, overflow: "hidden" }}
              >
                <div
                  className="relative w-full"
                  style={{ aspectRatio: "3 / 4" }}
                >
                  <Image
                    src={owner.image}
                    alt={`${owner.name}, ${owner.role}`}
                    fill
                    className="object-cover transition-transform ease-out group-hover:scale-105"
                    style={{ transitionDuration: "1000ms" }}
                    priority
                    sizes="(min-width: 1024px) 320px, 80vw"
                  />
                </div>
                <div
                  className="flex flex-col items-center gap-3"
                  style={{
                    padding: "var(--space-6)",
                    paddingTop: "var(--space-5)",
                  }}
                >
                  <div className="flex flex-col gap-1">
                    <span
                      style={{
                        fontFamily: "var(--font-display)",
                        fontSize: "28px",
                        color: "var(--text-primary)",
                      }}
                    >
                      {owner.name}
                    </span>
                    <span className="ts-text-secondary text-sm">{owner.role}</span>
                  </div>
                  <p
                    className="text-sm"
                    style={{ color: "var(--text-secondary)", margin: 0 }}
                  >
                    {owner.specialty}
                  </p>
                  <Link href="#scheduler" className="ts-link inline-flex items-center gap-2">
                    Reserve time with {owner.name.split(" ")[0]} →
                  </Link>
                </div>
              </article>
            </div>
            <div className="ts-grid-auto">
              {team.map((member) => (
                <article
                  key={member.name}
                  className="ts-card group flex flex-col text-center"
                  style={{ padding: 0, overflow: "hidden" }}
                >
                  <div
                    className="relative w-full"
                    style={{ aspectRatio: "3 / 4" }}
                    role="img"
                    aria-label={`Barber ${member.name}, ${member.specialty}`}
                  >
                    <div
                      className="absolute inset-0 transition-transform ease-out group-hover:scale-105"
                      style={{ transitionDuration: "1000ms" }}
                    >
                      <div
                        className="ts-portrait"
                        style={{ width: "100%", height: "100%", aspectRatio: "auto" }}
                      >
                        <span className="ts-portrait__mask" aria-hidden />
                      </div>
                    </div>
                  </div>
                  <div
                    className="flex flex-col items-center gap-3"
                    style={{
                      padding: "var(--space-6)",
                      paddingTop: "var(--space-5)",
                    }}
                  >
                    <div className="flex flex-col gap-1">
                      <span
                        style={{
                          fontFamily: "var(--font-display)",
                          fontSize: "28px",
                          color: "var(--text-primary)",
                        }}
                      >
                        {member.name}
                      </span>
                      <span className="ts-text-secondary text-sm">{member.role}</span>
                    </div>
                    <p
                      className="text-sm"
                      style={{ color: "var(--text-secondary)", margin: 0 }}
                    >
                      {member.specialty}
                    </p>
                    <Link href="#scheduler" className="ts-link inline-flex items-center gap-2">
                      Ask for {member.name.split(" ")[0]} →
                    </Link>
                  </div>
                </article>
              ))}
            </div>
            <div className="flex justify-end">
              <Link href="#scheduler" className="ts-link">
                Check each barber’s availability →
              </Link>
            </div>
          </div>
        </section>

        <section id="scheduler" className="ts-section">
          <div className="ts-container flex flex-col gap-8">
            <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
              <div>
                <span className="ts-eyebrow">Scheduler</span>
                <h2>Pick your seat.</h2>
                <p>Arrow keys move the grid; press enter to select a slot.</p>
              </div>
              <span className="ts-divider-chip" style={{ borderColor: "rgba(var(--shear-red-rgb), 0.5)" }}>
                Updated daily at 09:00
              </span>
            </div>
            <div
              role="grid"
              aria-label="Available appointment times"
              className="flex flex-col gap-6"
              tabIndex={0}
            >
              {scheduler.map((day) => (
                <div key={day.date} role="row">
                  <div className="flex flex-col gap-3 md:grid md:grid-cols-[140px_1fr] md:items-center">
                    <div>
                      <span className="ts-label" style={{ color: "var(--text-secondary)" }}>
                        {day.label}
                      </span>
                      <div
                        style={{
                          fontFamily: "var(--font-signage)",
                          fontSize: "24px",
                          color: "var(--text-primary)",
                        }}
                      >
                        {day.date}
                      </div>
                    </div>
                    <div className="flex flex-wrap gap-3" role="gridcell">
                      {day.slots.map((slot) => (
                        <button
                          key={`${day.date}-${slot.time}`}
                          type="button"
                          className="ts-slot"
                          data-state={slot.state}
                          aria-label={`${day.date} at ${slot.time}`}
                          aria-pressed={slot.state === "selected"}
                          disabled={slot.state === "unavailable" || slot.state === "past"}
                        >
                          {slot.time}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <div className="flex flex-wrap gap-4 text-sm" style={{ color: "var(--text-secondary)" }}>
              <span className="inline-flex items-center gap-2">
                <span className="ts-slot" data-state="selected" aria-hidden>
                  &nbsp;
                </span>
                Selected
              </span>
              <span className="inline-flex items-center gap-2">
                <span className="ts-slot" data-state="available" aria-hidden>
                  &nbsp;
                </span>
                Available
              </span>
              <span className="inline-flex items-center gap-2">
                <span className="ts-slot" data-state="unavailable" aria-hidden>
                  &nbsp;
                </span>
                Unavailable
              </span>
            </div>
            <div className="flex justify-end">
              <Link href="#visit" className="ts-link">
                See how to get here →
              </Link>
            </div>
          </div>
        </section>

        <section id="visit" className="ts-section">
          <div className="ts-container grid gap-8 lg:grid-cols-[0.8fr_1.2fr]">
            <div className="flex flex-col gap-5">
              <span className="ts-eyebrow">Visit us</span>
              <h2>Where blades meet brass.</h2>
              <p>
                Drop by our warehouse loft in the Old Market District. Parking is on-site, and we keep fresh espresso on tap.
              </p>
              <dl className="grid gap-3 text-sm" style={{ color: "var(--text-secondary)" }}>
                <div>
                  <dt className="ts-label">Address</dt>
                  <dd>142 Kingsley Yard, Old Market, Dublin 8</dd>
                </div>
                <div>
                  <dt className="ts-label">Contact</dt>
                  <dd>
                    <a className="ts-link" href="tel:+35318001234">
                      +353 1 800 1234
                    </a>{" "}
                    ·
                    <a className="ts-link" href="mailto:hello@topsalon.ie">
                      hello@topsalon.ie
                    </a>
                  </dd>
                </div>
              </dl>
              <div className="flex flex-col gap-2">
                <span className="ts-label">Hours</span>
                <ul className="grid gap-2 text-sm" style={{ color: "var(--text-secondary)" }}>
                  {hours.map((entry) => (
                    <li key={entry.day} className="flex items-center justify-between">
                      <span>{entry.day}</span>
                      <span>{entry.time}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <Link href="#home" className="ts-link">
                Book before you arrive →
              </Link>
            </div>
            <div className="relative overflow-hidden rounded-[var(--radius-sm)] border ts-border-default">
              <div
                className="absolute inset-0"
                style={{
                  background:
                    "linear-gradient(135deg, rgba(var(--bone-rgb), 0.06), rgba(var(--obsidian-rgb), 0.85)), url('data:image/svg+xml,%3Csvg xmlns=\'http://www.w3.org/2000/svg\' viewBox=\'0 0 160 160\'%3E%3Crect width=\'160\' height=\'160\' fill=\'rgba(255,255,255,0.03)\'/%3E%3C/svg%3E')",
                  backgroundSize: "cover",
                }}
              />
              <div className="relative flex h-full flex-col justify-between p-8" style={{ minHeight: "280px" }}>
                <div>
                  <span className="ts-label">Directions</span>
                  <p className="mt-3">
                    6 minutes from Heuston Station. Enter off Barrow Street; look for the brass placard.
                  </p>
                </div>
              <a
                href="https://maps.google.com/?q=TopSalon"
                target="_blank"
                rel="noreferrer"
                className="ts-cta-secondary"
                style={{ alignSelf: "flex-start" }}
              >
                Open in Maps
              </a>
              </div>
            </div>
          </div>
        </section>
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

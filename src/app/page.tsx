import type { Metadata } from "next";
import Link from "next/link";
import RevealOnScroll from "@/components/RevealOnScroll";
import Img from "@/components/Img";
import { galleryPhotoCount } from "@/content/gallery";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

const HERO_BG = "/images/hero-bokeh.jpg";
const HERO_DESKTOP = "/images/chief-hero-cut.png";
const HERO_MOBILE = "/images/chief-hero-cut-mobile.png";

const marqueeItems = [
  "Called to the Bar 1986",
  "Senior Advocate of Nigeria 1998",
  "Chartered Arbitrator (C.Arb.) · FCIArb",
  "National Leader in Arbitration, Who's Who Legal",
  "Band One, Chambers & Partners",
  "500 Leading Lawyers Worldwide · ICFM",
  "Founder & Chair, JICAM · Abuja",
  "Immediate Past Chair, CIArb Abuja Chapter",
  "Life Bencher, Body of Benchers",
  "OFR · MFR National Honours",
  "Fellow, FICMC · Member, AAA",
  "Chancellor, Newgate University, Minna",
  "Thomas Sankara Pan-African Prize 2024",
  "DiplCArb, Keble College, Oxford",
];

const authorityAreas = [
  {
    num: "01",
    title: "Arbitration & Mediation",
    text: "Chartered Arbitrator and certified mediator; domestic and cross-border ADR including institutional and ad-hoc proceedings.",
  },
  {
    num: "02",
    title: "Dispute Resolution & Litigation",
    text: "Landmark matters before Nigerian superior courts and foreign jurisdictions across four decades of advocacy.",
  },
  {
    num: "03",
    title: "Election Petitions",
    text: "Lead counsel to INEC and major political parties in nationally significant electoral disputes.",
  },
  {
    num: "04",
    title: "Corporate & Regulatory Counsel",
    text: "Adviser to banks, multinationals and government institutions; SEC-registered capital market consultant.",
  },
];

export default function HomePage() {
  return (
    <>
      {/* The full-bleed hero backdrop below is the LCP element. Its
          fetchPriority="high" makes React emit the matching
          <link rel="preload" as="image" imagesrcset> in <head>; nothing else
          on the site is preloaded. */}
      <section
        id="hero"
        className="relative bg-hero-bg overflow-hidden grain"
      >
        <div className="absolute inset-0" aria-hidden>
          <Img
            src={HERO_BG}
            alt=""
            fill
            priority
            fetchPriority="high"
            sizes="100vw"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-hero-bg/50" />
          <div className="absolute inset-0 bg-gradient-to-r from-hero-bg/20 via-hero-bg/45 to-hero-bg/90" />
          <div className="absolute inset-0 bg-gradient-to-t from-hero-bg via-transparent to-transparent" />
        </div>

        <div className="xl:hidden pointer-events-none absolute inset-x-0 top-0 bottom-0 z-[1]" aria-hidden>
          <Img
            src={HERO_MOBILE}
            alt=""
            fill
            priority
            skipWhen="(min-width: 1280px)"
            sizes="100vw"
            className="object-contain object-top scale-[1.12] sm:scale-[0.92] md:scale-[0.82] origin-top [object-position:center_top] drop-shadow-[0_18px_30px_rgba(0,0,0,0.5)]"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-hero-bg/10 via-hero-bg/40 to-hero-bg" />
        </div>

        <div className="section-container relative z-10">
          <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-end min-h-[82vh] xl:min-h-[100vh]">
            <div className="hidden xl:block relative xl:col-span-6 h-[92vh] self-end xl:-ml-6">
              <div
                className="absolute inset-0 [background:radial-gradient(55%_46%_at_60%_80%,rgba(0,0,0,0.5),transparent_72%)]"
                aria-hidden
              />
              <Img
                src={HERO_DESKTOP}
                alt="Chief Joe-Kyari Gadzama, OFR, SAN"
                fill
                priority
                skipWhen="(max-width: 1279.98px)"
                sizes="(min-width: 1280px) 60vw, 1px"
                className="object-contain object-bottom scale-[1.3] origin-bottom drop-shadow-[34px_20px_46px_rgba(0,0,0,0.62)] [object-position:center_bottom]"
              />
            </div>

            <div className="xl:col-span-6 relative z-10 pt-[58vw] sm:pt-[46vw] md:pt-[40vw] pb-6 xl:py-24 xl:pt-24 xl:pl-6 animate-fadeIn [text-shadow:0_1px_24px_rgba(6,12,26,0.7)]">
              <p className="eyebrow eyebrow-line mb-5 xl:mb-7 !text-[#E0C979]">
                Senior Advocate of Nigeria · Chartered Arbitrator
              </p>

              <h1
                className="text-white font-bold text-5xl sm:text-6xl xl:text-[80px] leading-[1.03] mb-5 xl:mb-6"
                style={{ fontFamily: "var(--font-display)" }}
              >
                Joe-Kyari{" "}
                <span
                  className="display-italic"
                  style={{ color: "#E7C97A", fontFamily: "var(--font-display)" }}
                >
                  Gadzama
                </span>
              </h1>

              <p className="font-display italic text-base sm:text-2xl mb-3" style={{ color: "#E7C97A" }}>
                OFR, SAN, Life Bencher, FCIArb, C.Arb.
              </p>

              <p className="text-on-dark/85 leading-relaxed max-w-xl mb-8 xl:mb-10 font-medium text-sm sm:text-base">
                Founding Principal Partner of J-K Gadzama LLP. Four decades at
                the Nigerian Bar, resolving complex commercial disputes through
                arbitration, mediation and advocacy of the highest order.
              </p>

              <div className="flex flex-wrap gap-4 mb-16 xl:mb-0">
                <Link href="/cv/arbitration-adr" className="btn-filled">
                  Arbitration &amp; ADR CV
                </Link>
                <Link href="/contact" className="btn-outline">
                  Contact
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

            <section
        className="bg-navy-deep border-t border-navy-line overflow-hidden py-5"
        aria-label="Credentials"
      >
        <div className="marquee-track">
          {[...marqueeItems, ...marqueeItems].map((item, i) => (
            <span
              key={i}
              className="flex items-center shrink-0 text-accent/90 text-[11px] font-semibold uppercase tracking-[0.22em] px-8"
            >
              {item}
              <span className="diamond ml-16 text-accent/50" aria-hidden />
            </span>
          ))}
        </div>
      </section>

      <section className="bg-bg py-24 lg:py-32">
        <div className="section-container">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-4">
              <RevealOnScroll>
                <p className="eyebrow eyebrow-line mb-6 font-bold">The Practitioner</p>
                <p
                  className="font-display font-bold leading-none text-text select-none"
                  style={{ fontSize: "clamp(72px, 10vw, 132px)" }}
                >
                  40<span className="text-accent-deep">+</span>
                </p>
                <p className="text-text font-semibold text-base mt-3 tracking-wide">
                  years at the Nigerian Bar
                </p>

                <div className="mt-8 pt-6 border-t border-hairline grid grid-cols-2 gap-4 max-w-xs">
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-accent-deep">
                      Called to Bar
                    </p>
                    <p className="font-display text-lg text-text font-bold mt-1">
                      1986
                    </p>
                  </div>
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-accent-deep">
                      SAN Elevation
                    </p>
                    <p className="font-display text-lg text-text font-bold mt-1">
                      1998
                    </p>
                  </div>
                </div>
              </RevealOnScroll>
            </div>

            <div className="lg:col-span-5">
              <RevealOnScroll delay={100}>
                <h2 className="text-3xl sm:text-4xl lg:text-[40px] leading-snug text-text mb-6">
                  A practitioner&apos;s authority across the full spectrum of{" "}
                  <span className="display-italic text-accent-deep">
                    dispute resolution
                  </span>
                  .
                </h2>
                <p className="text-text-muted leading-relaxed mb-6">
                  Called to the Nigerian Bar in 1986 and elevated to Senior
                  Advocate of Nigeria in 1998, Chief Gadzama has advised
                  governments, multinational corporations and leading
                  institutions. A Fellow of the Chartered Institute of
                  Arbitrators and one of the few Chartered Arbitrators in
                  Nigeria, he chairs the Board of Trustees of JICAM and is
                  recognised on Who&apos;s Who Legal as an arbitration expert.
                </p>
                <Link href="/about" className="arrow-link">
                  Read full profile <span aria-hidden>→</span>
                </Link>
              </RevealOnScroll>
            </div>

            <div className="lg:col-span-3">
              <RevealOnScroll delay={200}>
                <div className="relative group overflow-hidden rounded shadow-2xl border border-accent/30 bg-surface2 aspect-[3/4]">
                  <Img
                    src="/images/gallery/g6-san-seated.jpg"
                    alt="Chief Joe-Kyari Gadzama, SAN"
                    fill
                    sizes="(max-width: 1024px) 100vw, 25vw"
                    className="object-cover object-top transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-navy-deep/85 via-transparent to-transparent" />
                  <div className="absolute bottom-3 inset-x-3 text-center">
                    <p className="text-accent text-[11px] font-bold uppercase tracking-[0.18em]">Senior Advocate of Nigeria</p>
                    <p className="text-white/70 text-[10px] font-serif italic">Ceremonial Robes</p>
                  </div>
                  <div className="absolute top-2 left-2 w-4 h-4 border-t-2 border-l-2 border-accent/80" />
                  <div className="absolute bottom-2 right-2 w-4 h-4 border-b-2 border-r-2 border-accent/80" />
                </div>
              </RevealOnScroll>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-surface border-y border-hairline py-24 lg:py-28">
        <div className="section-container">
          <RevealOnScroll>
            <div className="flex items-end justify-between mb-10">
              <div>
                <p className="eyebrow eyebrow-line mb-5">Areas of Authority</p>
                <h2 className="text-3xl sm:text-4xl text-text">
                  Four decades of{" "}
                  <span className="display-italic text-accent-deep">counsel</span>
                </h2>
              </div>
              <Link href="/cv/general" className="arrow-link hidden sm:inline-flex">
                General CV <span aria-hidden>→</span>
              </Link>
            </div>
          </RevealOnScroll>

          <div>
            {authorityAreas.map((area, idx) => (
              <RevealOnScroll key={area.num} delay={idx * 70}>
                <div className="numbered-row">
                  <span className="num">{area.num}</span>
                  <div>
                    <h3 className="text-xl sm:text-2xl text-text mb-1.5">
                      {area.title}
                    </h3>
                    <p className="text-text-muted text-sm leading-relaxed max-w-2xl">
                      {area.text}
                    </p>
                  </div>
                  <span className="text-accent-deep hidden md:block" aria-hidden>
                    →
                  </span>
                </div>
              </RevealOnScroll>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-hero-bg relative overflow-hidden grain py-24 lg:py-28">
        <div className="pointer-events-none absolute inset-0" aria-hidden>
          <div className="bokeh top-[-30px] left-[10%] w-64 h-64 bg-accent/[0.10]" />
          <div className="bokeh bottom-[-40px] right-[12%] w-72 h-72 bg-accent/[0.08]" />
        </div>
        <div className="section-container relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7">
              <RevealOnScroll>
                <p className="eyebrow eyebrow-line mb-6">
                  Alternative Dispute Resolution
                </p>
                <h2 className="text-nav-text text-4xl sm:text-5xl mb-6">
                  JICAM
                </h2>
                <p className="text-on-dark-muted leading-relaxed max-w-2xl mb-8">
                  The Janada International Centre for Arbitration and Mediation,
                  established 2015, is a leading neutral venue for domestic and
                  international commercial disputes. Chief J-K Gadzama, SAN
                  serves as Chairman of the Board of Trustees; since 2022 the
                  Centre has also served as a training hub for ADR
                  professionals.
                </p>
                <div className="flex flex-wrap items-center gap-4">
                  <a
                    href="https://jicam.org"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="arrow-link"
                  >
                    Visit JICAM <span aria-hidden>→</span>
                  </a>
                  <Link href="/cv/arbitration-adr" className="btn-outline text-xs !py-2 !px-4">
                    Arbitration CV
                  </Link>
                </div>
              </RevealOnScroll>
            </div>

            <div className="lg:col-span-5">
              <RevealOnScroll delay={150}>
                <div className="relative rounded overflow-hidden shadow-2xl border border-accent/30 bg-surface2 aspect-[4/3] group">
                  <Img
                    src="/images/gallery/g9-desk.jpg"
                    alt="Chief Gadzama in chambers"
                    fill
                    sizes="(max-width: 1024px) 100vw, 42vw"
                    className="object-cover object-top transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-navy-deep/90 via-navy-deep/30 to-transparent" />
                  <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between">
                    <div>
                      <p className="text-white font-display font-semibold text-base">In Chambers &amp; Arbitration</p>
                      <p className="text-white/60 text-xs">J-K Gadzama Court, Abuja</p>
                    </div>
                    <div className="border border-accent/60 bg-navy-deep/80 backdrop-blur-xs px-3 py-1.5 text-center shadow">
                      <p className="font-display text-accent text-xl font-bold leading-none">2015</p>
                      <p className="text-white/70 text-[9px] uppercase tracking-wider">JICAM Est.</p>
                    </div>
                  </div>
                  <div className="absolute top-2 left-2 w-4 h-4 border-t-2 border-l-2 border-accent/80" />
                  <div className="absolute bottom-2 right-2 w-4 h-4 border-b-2 border-r-2 border-accent/80" />
                </div>
              </RevealOnScroll>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-bg py-24 lg:py-32">
        <div className="section-container relative z-10">
          <RevealOnScroll>
            <div className="max-w-3xl mx-auto text-center">
              <span
                className="font-display text-accent-deep text-7xl leading-none block mb-4"
                aria-hidden
              >
                &ldquo;
              </span>
              <p className="pull-quote mb-8">
                Recognised on Who&apos;s Who Legal as an arbitration expert and
                named among the 500 leading lawyers in the world.
              </p>
              <hr className="gold-rule mx-auto" />
            </div>
          </RevealOnScroll>
        </div>
      </section>

      {/* Visual Archive Highlights */}
      <section className="bg-surface py-20 lg:py-28 border-t border-hairline">
        <div className="section-container">
          <RevealOnScroll>
            <div className="flex flex-col md:flex-row md:items-end justify-between mb-12">
              <div>
                <p className="eyebrow eyebrow-line mb-4 font-bold">Photographic Archive</p>
                <h2 className="text-3xl sm:text-4xl text-text">
                  Moments of{" "}
                  <span className="display-italic text-accent-deep">Advocacy &amp; Service</span>
                </h2>
              </div>
              <Link href="/gallery" className="arrow-link mt-4 md:mt-0 font-semibold">
                Explore Full Gallery ({galleryPhotoCount} Photos) <span aria-hidden>→</span>
              </Link>
            </div>
          </RevealOnScroll>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                src: "/images/gallery/g7-san-robes.jpg",
                title: "The Silk Advocate",
                subtitle: "Robed & Bewigged for Court",
                badge: "Court Advocacy",
              },
              {
                src: "/images/gallery/g12-chancellor.jpg",
                title: "University Chancellor",
                subtitle: "Newgate University, Minna",
                badge: "Academia",
              },
              {
                src: "/images/gallery/g3-bookshelf.jpg",
                title: "In Chambers",
                subtitle: "Among the Law Reports",
                badge: "Jurisprudence",
              },
              {
                src: "/images/gallery/g4-casual.jpg",
                title: "Beyond the Bar",
                subtitle: "A candid portrait",
                badge: "Personal",
              },
            ].map((item, idx) => (
              <RevealOnScroll key={item.src} delay={idx * 90}>
                <Link href="/gallery" className="block group">
                  <div className="relative aspect-[3/4] overflow-hidden rounded bg-surface2 border border-accent/20 shadow-md group-hover:border-accent/60 group-hover:shadow-xl transition-all duration-500">
                    <Img
                      src={item.src}
                      alt={item.title}
                      fill
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                      className="object-cover object-top transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-navy-deep/90 via-navy-deep/20 to-transparent" />
                    <span className="absolute top-3 right-3 text-[10px] font-semibold uppercase tracking-[0.14em] px-2.5 py-1 rounded bg-navy-deep/80 text-accent border border-accent/30 backdrop-blur-xs shadow">
                      {item.badge}
                    </span>
                    <div className="absolute bottom-4 inset-x-4">
                      <p className="text-white font-display text-lg font-bold group-hover:text-accent transition-colors">
                        {item.title}
                      </p>
                      <p className="text-white/70 text-xs mt-0.5">
                        {item.subtitle}
                      </p>
                    </div>
                  </div>
                </Link>
              </RevealOnScroll>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-bg border-t border-hairline py-24 lg:py-28">
        <div className="section-container">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                title: "Curriculum Vitae",
                text: "Arbitration & ADR and General CVs, available to view and download.",
                href: "/cv/arbitration-adr",
                cta: "Explore",
              },
              {
                title: "Publications",
                text: "Books and scholarly papers on arbitration, ADR and Nigerian commercial law.",
                href: "/publications",
                cta: "Browse",
              },
              {
                title: "Vital Links",
                text: "J-K Gadzama LLP · JICAM · Newgate University, Minna.",
                href: "/vital-links",
                cta: "Visit",
              },
            ].map((card, idx) => (
              <RevealOnScroll key={card.title} delay={idx * 120}>
                <Link href={card.href} className="block h-full">
                  <div className="card-luxury card-accent-top h-full flex flex-col justify-between min-h-[230px] p-8 md:p-10 shadow-sm hover:shadow-xl">
                    <div>
                      <h3 className="text-2xl text-text mb-4 font-bold">{card.title}</h3>
                      <p className="text-text-muted text-sm leading-relaxed">
                        {card.text}
                      </p>
                    </div>
                    <span className="arrow-link mt-8">
                      {card.cta} <span aria-hidden>→</span>
                    </span>
                  </div>
                </Link>
              </RevealOnScroll>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

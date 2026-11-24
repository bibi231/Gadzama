import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import RevealOnScroll from "@/components/RevealOnScroll";
import SocialEmbeds from "@/components/SocialEmbeds";
import SocialIcon from "@/components/SocialIcon";
import { socials } from "@/content/site";

export const metadata: Metadata = {
  title: "Socials",
  alternates: { canonical: "/socials/" },
  description:
    "Follow Chief Joe-Kyari Gadzama, OFR, SAN on X (Twitter), Facebook, Instagram and LinkedIn. Latest posts and updates.",
};

export default function SocialsPage() {
  const live = socials.filter((s) => !s.pending);

  return (
    <>
      <PageHeader
        eyebrow="Socials"
        title="Follow Chief Gadzama"
        subtitle="Updates from the Bar, the arbitration community and public life, across his social channels."
      >
        <ul className="mt-8 flex flex-wrap gap-3">
          {live.map((s) => (
            <li key={s.platform}>
              <a
                href={s.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-2.5 pl-2 pr-4 py-2 rounded-full border border-white/20 text-on-dark hover:border-accent transition-colors"
              >
                <span className="w-8 h-8 rounded-full bg-white/10 text-accent flex items-center justify-center group-hover:bg-accent group-hover:text-navy transition-colors">
                  <SocialIcon icon={s.icon} className="w-4 h-4" />
                </span>
                <span className="text-sm">
                  <span className="sr-only">{s.platform}: </span>
                  {s.handle}
                </span>
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            </li>
          ))}
        </ul>
      </PageHeader>

      <section className="bg-bg py-14 md:py-20">
        <div className="section-container">
          <RevealOnScroll>
            <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-10">
              <div>
                <p className="eyebrow eyebrow-line mb-4">Latest from his channels</p>
                <h2 className="text-3xl sm:text-4xl text-text">
                  Posts &amp; <span className="display-italic text-accent-deep">updates</span>
                </h2>
              </div>
              <p className="text-text-muted text-sm leading-relaxed max-w-md">
                To protect your privacy, feeds from X and Facebook are not loaded
                until you choose to view them. Nothing is shared with those
                networks before you click.
              </p>
            </div>
          </RevealOnScroll>

          <SocialEmbeds />
        </div>
      </section>
    </>
  );
}

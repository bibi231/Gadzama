import Link from "next/link";
import { siteConfig, contact, socials, navigation } from "@/content/site";
import SocialIcon from "@/components/SocialIcon";

export default function Footer() {
  const pageLinks = navigation.filter((n) => !n.isButton);
  const year = new Date().getFullYear();

  return (
    <footer id="site-footer" className="bg-footer-bg text-nav-text pt-16 pb-8">
      <div className="section-container">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
                    <div>
            <h3
              className="text-2xl font-bold text-accent mb-3"
              style={{ fontFamily: "var(--font-display)" }}
            >
              Joe-Kyari Gadzama, <span className="display-italic">OFR, SAN</span>
            </h3>
            <p className="text-on-dark-subtle text-sm leading-relaxed">
              Senior Advocate of Nigeria · Chartered Arbitrator · ADR
              Practitioner
            </p>
          </div>

                    <div>
            <h4 className="eyebrow mb-4">Contact</h4>
            <a
              href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
                contact.address.full
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="block text-sm not-italic text-on-dark-subtle leading-relaxed hover:text-accent transition-colors"
            >
              {contact.address.line1}
              <br />
              {contact.address.line2}
              <br />
              {contact.address.line3}
            </a>
            <a
              href={`tel:${contact.phone.replace(/[^\d+]/g, "")}`}
              className="block text-sm text-on-dark-subtle hover:text-accent transition-colors mt-3"
            >
              {contact.phone}
            </a>
            <a
              href={`mailto:${contact.email}`}
              className="block text-sm text-on-dark-subtle hover:text-accent transition-colors mt-1"
            >
              {contact.email}
            </a>
          </div>

                    <div>
            <h4 className="eyebrow mb-4">Explore</h4>
            <div className="flex flex-wrap gap-x-4 gap-y-1">
              {pageLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="text-sm text-on-dark-subtle hover:text-accent transition-colors"
                >
                  {link.label}
                </Link>
              ))}
              <Link
                href="/contact"
                className="text-sm text-on-dark-subtle hover:text-accent transition-colors"
              >
                Contact
              </Link>
            </div>

            <div className="flex items-center gap-4 mt-6">
              {socials
                .filter((s) => !s.pending)
                .map((s) => (
                  <a
                    key={s.platform}
                    href={s.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${s.platform} (opens in a new tab)`}
                    className="w-10 h-10 -m-2 flex items-center justify-center text-on-dark-subtle hover:text-accent transition-colors"
                  >
                    <SocialIcon icon={s.icon} />
                  </a>
                ))}
              <Link
                href="/socials"
                className="ml-2 text-xs font-semibold uppercase tracking-[0.18em] text-accent hover:text-on-dark transition-colors"
              >
                Latest posts →
              </Link>
            </div>
          </div>
        </div>

                <div className="border-t border-navy-line pt-6 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-on-dark-subtle text-xs">
            © {year} {siteConfig.title}
          </p>
          <p className="text-on-dark-subtle text-xs">
            Built by{" "}
            <a
              href={siteConfig.builtByUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-accent transition-colors"
            >
              {siteConfig.builtBy}
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}

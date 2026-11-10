"use client";

import { useCallback, useState } from "react";
import ConsentEmbed from "@/components/ConsentEmbed";
import SocialIcon from "@/components/SocialIcon";
import { socials, instagramPostUrls } from "@/content/site";

type TwttrWindow = Window & { twttr?: { widgets?: { load: (el?: HTMLElement) => void } } };
type InstgrmWindow = Window & { instgrm?: { Embeds?: { process: () => void } } };

const byIcon = (icon: string) => socials.find((s) => s.icon === icon && !s.pending);

function mode(): "light" | "dark" {
  return typeof document !== "undefined" && document.documentElement.dataset.mode === "dark" ? "dark" : "light";
}

function XTimeline({ url, handle }: { url: string; handle: string }) {
  // widgets.js turns this anchor into the official timeline. Twitter's own
  // domain is used in the href because widgets.js does not yet accept x.com.
  const screenName = url.replace(/\/+$/, "").split("/").pop();
  return (
    <a
      className="twitter-timeline"
      data-height="640"
      data-dnt="true"
      data-chrome="noheader nofooter transparent"
      data-theme={mode()}
      href={`https://twitter.com/${screenName}?ref_src=twsrc%5Etfw`}
    >
      Posts by {handle}
    </a>
  );
}

function FacebookPage({ url }: { url: string }) {
  const src =
    "https://www.facebook.com/plugins/page.php?" +
    new URLSearchParams({
      href: url,
      tabs: "timeline",
      width: "500",
      height: "640",
      small_header: "true",
      adapt_container_width: "true",
      hide_cover: "false",
      show_facepile: "false",
    }).toString();
  return (
    <iframe
      title="Facebook posts by Joe-Kyari Gadzama SAN"
      src={src}
      width="500"
      height="640"
      className="w-full max-w-[500px] border-0 overflow-hidden rounded"
      allow="encrypted-media; clipboard-write; picture-in-picture; web-share"
      referrerPolicy="strict-origin-when-cross-origin"
    />
  );
}

function InstagramPosts({ urls }: { urls: string[] }) {
  return (
    <div className="w-full grid gap-6 justify-items-center">
      {urls.map((u) => (
        <blockquote
          key={u}
          className="instagram-media"
          data-instgrm-permalink={u}
          data-instgrm-version="14"
          style={{ width: "100%", maxWidth: 540, minWidth: 280, margin: 0 }}
        >
          <a href={u} target="_blank" rel="noopener noreferrer">
            View this post on Instagram
          </a>
        </blockquote>
      ))}
    </div>
  );
}

function ProfileCard({
  icon,
  network,
  handle,
  url,
  text,
  cta,
}: {
  icon: "linkedin" | "instagram";
  network: string;
  handle: string;
  url: string;
  text: string;
  cta: string;
}) {
  return (
    <section
      aria-label={`${network} profile`}
      className="relative bg-hero-bg grain rounded-lg overflow-hidden card-accent-top shadow-sm"
    >
      <div className="pointer-events-none absolute inset-0" aria-hidden>
        <div className="bokeh top-[-40px] right-[-20px] w-48 h-48 bg-accent/[0.12]" />
      </div>
      <div className="relative z-10 p-6 sm:p-8 flex flex-col h-full">
        <div className="flex items-center gap-4 mb-5">
          <span className="w-12 h-12 rounded-full border border-accent/40 text-accent flex items-center justify-center">
            <SocialIcon icon={icon} className="w-5 h-5" />
          </span>
          <div className="min-w-0">
            <p className="eyebrow !tracking-[0.22em]">{network}</p>
            <p className="font-display text-xl text-on-dark truncate">{handle}</p>
          </div>
        </div>
        <p className="text-on-dark-muted text-sm leading-relaxed mb-6">{text}</p>
        <a
          href={url}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-filled self-start mt-auto"
        >
          {cta} <span aria-hidden>↗</span>
          <span className="sr-only"> (opens in a new tab)</span>
        </a>
      </div>
    </section>
  );
}

export default function SocialEmbeds() {
  const x = byIcon("twitter");
  const fb = byIcon("facebook");
  const ig = byIcon("instagram");
  const li = byIcon("linkedin");

  // X frequently refuses embedded timelines for signed-out visitors (rate
  // limits / login wall) and then renders nothing. Detect that and show a
  // clear fallback instead of an empty box.
  const [xEmpty, setXEmpty] = useState(false);
  const onTwitterReady = useCallback((el: HTMLElement) => {
    (window as TwttrWindow).twttr?.widgets?.load(el);
    window.setTimeout(() => {
      const frame = el.querySelector<HTMLIFrameElement>("iframe[id^='twitter-widget']");
      if (!frame || frame.offsetHeight < 120) setXEmpty(true);
    }, 9000);
  }, []);
  const onInstagramReady = useCallback(() => {
    (window as InstgrmWindow).instgrm?.Embeds?.process();
  }, []);

  return (
    <div className="space-y-8">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
        {x && (
          <ConsentEmbed
            network="X"
            icon="twitter"
            title="Latest posts"
            handle={x.handle}
            profileUrl={x.url}
            profileLabel="Open on X"
            blurb="Recent posts and reposts from Chief Gadzama's X (Twitter) timeline."
            minHeight={680}
            scriptSrc="https://platform.twitter.com/widgets.js"
            onReady={onTwitterReady}
          >
            {xEmpty ? (
              <div className="self-center text-center max-w-sm py-10" role="status">
                <span className="mx-auto mb-5 w-14 h-14 rounded-full border border-hairline text-accent-deep flex items-center justify-center">
                  <SocialIcon icon="twitter" className="w-6 h-6" />
                </span>
                <p className="text-text font-semibold mb-2">X did not return the timeline</p>
                <p className="text-text-muted text-sm leading-relaxed mb-6">
                  X often limits embedded timelines for visitors who are not signed in.
                  The latest posts are always available on X itself.
                </p>
                <a href={x.url} target="_blank" rel="noopener noreferrer" className="btn-filled">
                  View posts on X <span aria-hidden>↗</span>
                </a>
              </div>
            ) : (
              <XTimeline url={x.url} handle={x.handle} />
            )}
          </ConsentEmbed>
        )}
        {fb && (
          <ConsentEmbed
            network="Facebook"
            icon="facebook"
            title="Page timeline"
            handle={fb.handle}
            profileUrl={fb.url}
            profileLabel="Open on Facebook"
            blurb="Updates, photographs and announcements from the official Facebook page."
            minHeight={680}
          >
            <FacebookPage url={fb.url} />
          </ConsentEmbed>
        )}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
        {ig &&
          (instagramPostUrls.length > 0 ? (
            <ConsentEmbed
              network="Instagram"
              icon="instagram"
              title="Selected posts"
              handle={ig.handle}
              profileUrl={ig.url}
              profileLabel="Open on Instagram"
              blurb="Photographs and moments shared on Instagram."
              minHeight={560}
              scriptSrc="https://www.instagram.com/embed.js"
              onReady={onInstagramReady}
            >
              <InstagramPosts urls={instagramPostUrls} />
            </ConsentEmbed>
          ) : (
            <ProfileCard
              icon="instagram"
              network="Instagram"
              handle={ig.handle}
              url={ig.url}
              text="Photographs from court, chambers, ceremonies and public life, shared on Instagram."
              cta="View on Instagram"
            />
          ))}
        {li && (
          <ProfileCard
            icon="linkedin"
            network="LinkedIn"
            handle={li.handle}
            url={li.url}
            text="Professional profile, appointments and articles. LinkedIn does not offer an embeddable feed for personal profiles, so the profile opens on LinkedIn."
            cta="View LinkedIn profile"
          />
        )}
      </div>
    </div>
  );
}

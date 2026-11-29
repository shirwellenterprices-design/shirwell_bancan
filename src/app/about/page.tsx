import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { MarketingHeader } from "@/components/shirwell/marketing-header";
import { BottomNav } from "@/components/shirwell/bottom-nav";
import { ContentPageAds } from "@/components/ads/content-page-ads";
import { JsonLdScript } from "@/components/seo/json-ld-script";
import { ARTIST_STORY, RECORDING_PHILOSOPHY } from "@/lib/editorial-content";
import { BUSINESS_LOCATION, SUPPORT_EMAIL } from "@/config/contact";
import { absoluteUrl, getBrandFaqJsonLd, HOME_PATH, SITE_NAME } from "@/lib/seo";

const glassCard =
  "rounded-xl border border-white/[0.06] bg-[rgba(255,255,255,0.05)] backdrop-blur-md";

export const metadata: Metadata = {
  title: "About Me — Shirwell Bancan | Shirwell Music",
  description:
    "About Shirwell Bancan — 45 years of original Shirwell music. Singer, songwriter, and performer Shirwell Bancan. Official Shirwell site.",
  keywords: ["shirwell bancan", "shirwell", "shirwell music", "about Shirwell"],
  alternates: { canonical: "/about" },
  openGraph: {
    title: "About Shirwell Bancan | Shirwell Music",
    description:
      "The story behind Shirwell and Shirwell Bancan — decades of original Shirwell music.",
    url: "/about",
    images: [{ url: "/about/shirwell-about-portrait.jpeg", alt: `${SITE_NAME} portrait — 45 years of original songs` }],
  },
};

export default function AboutPage() {
  return (
    <>
      <JsonLdScript data={getBrandFaqJsonLd(absoluteUrl(HOME_PATH))} />
      <div className="page-shell">
      <MarketingHeader />
      <main className="mx-auto w-full max-w-5xl flex-1 px-4 py-10 sm:px-6 sm:py-14">
        <article className="space-y-8">
          <header className={`${glassCard} grid overflow-hidden md:grid-cols-[minmax(280px,0.8fr)_minmax(0,1.2fr)]`}>
            <div className="relative flex min-h-[520px] items-center justify-center overflow-hidden bg-black/30 p-8 sm:min-h-[600px] md:min-h-[620px]">
              <div className="relative aspect-square w-full max-w-[420px] overflow-hidden rounded-full ring-2 ring-[#FFC107]/50 ring-offset-4 ring-offset-black/20">
                <Image
                  src="/about/shirwell-about-portrait.jpeg"
                  alt={`Portrait of ${SITE_NAME}`}
                  fill
                  sizes="(max-width: 767px) calc(100vw - 4rem), 420px"
                  className="object-cover object-[center_30%]"
                  priority
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-transparent" />
              </div>
            </div>
            <div className="flex flex-col justify-center px-6 py-10 sm:px-10 sm:py-12">
              <p className="text-xs font-semibold uppercase tracking-[0.28em] text-[#FFC107]/75">
                About me
              </p>
              <h1 className="mt-4 font-serif text-3xl font-semibold leading-tight text-[#FFC107] sm:text-4xl">
                Shirwell Bancan
              </h1>
              <p className="mt-5 max-w-xl text-lg leading-relaxed text-zinc-100 sm:text-xl">
                Singer, songwriter, producer, and performer.
              </p>
              <p className="mt-4 max-w-xl text-sm leading-relaxed text-zinc-300 sm:text-[15px]">
                For more than 45 years, I have turned real moments into original songs —
                heartfelt ballads, driving rock, and melodies made to stay with you.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link
                  href="/music"
                  className="rounded-lg border border-[#FFC107]/30 bg-[#FFC107] px-4 py-2.5 text-sm font-semibold text-black transition hover:bg-[#FFD54F]"
                >
                  Listen to my music
                </Link>
                <Link
                  href="/discography"
                  className="rounded-lg border border-white/10 bg-white/[0.05] px-4 py-2.5 text-sm font-semibold text-zinc-100 transition hover:border-[#FFC107]/30"
                >
                  View discography
                </Link>
              </div>
            </div>
          </header>

          <section className={`${glassCard} p-6 sm:p-8`}>
            <div className="space-y-4 text-sm leading-relaxed text-zinc-300 sm:text-[15px]">
              <p>
                <strong className="text-zinc-200">{SITE_NAME}</strong> is a singer, songwriter,
                and producer with more than four decades of original music — a legacy built on
                passion, storytelling, and timeless melodies that connect with listeners of every
                age.
              </p>
              <p>
                From the stage to the studio, Shirwell brings showmanship and heart to every
                song. His work spans heartfelt ballads, driving originals, and performances that
                feel both classic and unmistakably his own. This site is the official home for
                streaming his catalogue, discovering new releases, and staying close to the music.
              </p>
              <p>
                <strong className="text-zinc-200">45 years. Countless songs. One extraordinary journey.</strong>{" "}
                Whether you are hearing Shirwell for the first time or have followed the music for
                years, welcome — you are part of a story that keeps growing.
              </p>
            </div>
          </section>

          <section className={`${glassCard} p-6 sm:p-8`}>
            <h2 className="font-serif text-lg font-semibold text-[#FFC107]">Background</h2>
            <div className="mt-4 space-y-4 text-sm leading-relaxed text-zinc-300 sm:text-[15px]">
              <p>
                Based in {BUSINESS_LOCATION}, Shirwell Bancan has spent more than 45 years
                writing, recording, and performing original music. The catalogue spans
                heartfelt ballads, driving rock originals, and stage performances built on
                storytelling and showmanship.
              </p>
              <p>
                Notable releases include the <strong className="text-zinc-200">Black Horse</strong>{" "}
                limited-edition vinyl — a collection of standout songs from decades on the road —{" "}
                alongside singles and albums streamed here on the official Shirwell music player.
              </p>
            </div>
          </section>

          <section className={`${glassCard} p-6 sm:p-8`}>
            <h2 className="font-serif text-lg font-semibold text-[#FFC107]">
              {ARTIST_STORY.title}
            </h2>
            <div className="mt-4 space-y-4 text-sm leading-relaxed text-zinc-300 sm:text-[15px]">
              {ARTIST_STORY.paragraphs.map((p) => (
                <p key={p.slice(0, 48)}>{p}</p>
              ))}
            </div>
          </section>

          <section className={`${glassCard} p-6 sm:p-8`}>
            <h2 className="font-serif text-lg font-semibold text-[#FFC107]">
              {RECORDING_PHILOSOPHY.title}
            </h2>
            <div className="mt-4 space-y-4 text-sm leading-relaxed text-zinc-300 sm:text-[15px]">
              {RECORDING_PHILOSOPHY.paragraphs.map((p) => (
                <p key={p.slice(0, 48)}>{p}</p>
              ))}
            </div>
          </section>

          <section className={`${glassCard} p-6 sm:p-8`}>
            <h2 className="font-serif text-lg font-semibold text-[#FFC107]">Career timeline</h2>
            <div className="mt-4 space-y-4 text-sm leading-relaxed text-zinc-300 sm:text-[15px]">
              <p>
                <strong className="text-zinc-200">1970s–1980s:</strong> Early rock and ballad
                writing, club dates, and the first studio demos that would later surface on
                releases such as Come on Babe and Baby Gonna Rock.
              </p>
              <p>
                <strong className="text-zinc-200">1990s–2000s:</strong> Stage-focused years —
                larger venues, expanded backing bands, and songs like Black Horse that tied
                visual showmanship to the music.
              </p>
              <p>
                <strong className="text-zinc-200">2010s–present:</strong> Digital masters,
                the Lily the Dancing Machine rock and club mixes, and the Black Horse anthology
                documenting 45 years of originals. The official player on this site streams
                approved masters; the{" "}
                <Link href="/discography" className="text-[#FFC107] underline-offset-2 hover:underline">
                  Discography
                </Link>{" "}
                page explains each track.
              </p>
            </div>
          </section>

          <section className={`${glassCard} p-6 sm:p-8`}>
            <h2 className="font-serif text-lg font-semibold text-[#FFC107]">What you will find here</h2>
            <ul className="mt-4 list-disc space-y-2 pl-5 text-sm leading-relaxed text-zinc-300 sm:text-[15px]">
              <li>
                <Link href="/discography" className="text-[#FFC107] underline-offset-2 hover:underline">
                  Discography
                </Link>{" "}
                — track-by-track notes for the Black Horse album and streaming catalogue.
              </li>
              <li>
                <Link href="/music" className="text-[#FFC107] underline-offset-2 hover:underline">
                  Stream music
                </Link>{" "}
                — listen to original songs anytime on the Shirwell player.
              </li>
              <li>
                <Link href="/cds" className="text-[#FFC107] underline-offset-2 hover:underline">
                  CDs &amp; vinyl
                </Link>{" "}
                — physical releases including The Complete Collection and limited editions.
              </li>
              <li>
                <Link href="/flowers" className="text-[#FFC107] underline-offset-2 hover:underline">
                  Flowers
                </Link>{" "}
                — Nati Roses and special bunches from a long-standing partnership.
              </li>
              <li>
                <Link href="/journal" className="text-[#FFC107] underline-offset-2 hover:underline">
                  Journal
                </Link>{" "}
                — original essays on songwriting, touring, vinyl, and the catalogue.
              </li>
              <li>
                <Link href="/listening-guide" className="text-[#FFC107] underline-offset-2 hover:underline">
                  Listening guide
                </Link>{" "}
                — curated path for first-time listeners.
              </li>
              <li>
                <Link href="/newsletter" className="text-[#FFC107] underline-offset-2 hover:underline">
                  Newsletter
                </Link>{" "}
                — news, releases, and updates from Shirwell.
              </li>
              <li>
                <Link href="/premium" className="text-[#FFC107] underline-offset-2 hover:underline">
                  Premium
                </Link>{" "}
                — unlimited streaming, early access, and member benefits.
              </li>
            </ul>
          </section>

          <section className={`${glassCard} p-6 sm:p-8`}>
            <h2 className="font-serif text-lg font-semibold text-[#FFC107]">Get in touch</h2>
            <p className="mt-4 text-sm leading-relaxed text-zinc-300 sm:text-[15px]">
              Questions, bookings, or general enquiries:{" "}
              <a
                href={`mailto:${SUPPORT_EMAIL}`}
                className="text-[#FFC107] underline-offset-2 hover:underline"
              >
                {SUPPORT_EMAIL}
              </a>
              . For help using the site, visit our{" "}
              <Link href="/support" className="text-[#FFC107] underline-offset-2 hover:underline">
                Support
              </Link>{" "}
              page or the{" "}
              <Link href="/contact" className="text-[#FFC107] underline-offset-2 hover:underline">
                Contact
              </Link>{" "}
              page.
            </p>
            <p className="mt-6 border-t border-white/[0.08] pt-6 text-xs text-zinc-500">
              © {new Date().getFullYear()} {SITE_NAME}. Shirwell™ — All rights reserved.
            </p>
          </section>
        </article>
        <ContentPageAds />
      </main>
      <BottomNav />
    </div>
    </>
  );
}

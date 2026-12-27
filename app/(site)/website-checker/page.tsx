import type { Metadata } from "next";
import { Accordion } from "@/components/ui/Accordion";
import { PageHeader } from "@/components/PageHeader";
import { SiteChecker } from "@/components/SiteChecker";
import { JsonLd, breadcrumbLd, pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta(
  "/website-checker",
  "Free website checker: speed, mobile and SEO",
  "Check your site's speed, mobile experience and SEO with Google's own data, in plain English. Free, no sign-up, results in under a minute.",
);

const how = [
  { t: "Google's real-visitor data", d: "How the site behaved for actual visitors on phones over the last 28 days, from the Chrome UX Report." },
  { t: "A fresh phone test", d: "Google's PageSpeed test loads the page on a simulated phone and scores speed, SEO, accessibility and best practices." },
  { t: "Plain-English fixes", d: "Each problem comes with what it costs you, so you know what's worth fixing first." },
];

const questions = [
  {
    q: "What does the website checker test?",
    a: "Four things on a phone: how fast the page loads, whether it follows basic SEO rules, how accessible it is and whether it uses safe, current web practices. If Google has enough real visitors for your site, you also see how it behaved for them.",
  },
  {
    q: "What is a good website speed score?",
    a: "Google counts 90 to 100 as good, 50 to 89 as needing work and below 50 as poor. The score is one simulated visit, so it moves a little each time. Real visitor data matters more when you have it.",
    link: { href: "/guides/website-speed-core-web-vitals", label: "Core Web Vitals explained" },
  },
  {
    q: "Why is my website slow on phones?",
    a: "The usual causes are large images, too many plugins or tracking scripts, and slow hosting. Fix the images first, because it is the cheapest change and often the biggest one.",
  },
  {
    q: "Will a better score move my site up on Google?",
    a: "Only a little. Speed helps visitors stay, but useful content and links from other sites matter more for ranking.",
    link: { href: "/guides/website-audit-checklist-small-business", label: "Full website audit checklist" },
  },
];

export default function WebsiteCheckerPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbLd([
          { name: "Home", path: "/" },
          { name: "Website checker", path: "/website-checker" },
        ])}
      />
      <PageHeader
        eyebrow="Free tool"
        title="Free website checker for speed, mobile and SEO."
        intro="Paste your address into this free website checker. You get speed, mobile and SEO results from Google's own data, and a plain list of what to fix. No sign-up."
      />
      <section className="mx-auto max-w-4xl px-6 pb-20">
        <SiteChecker />
      </section>
      <section className="mx-auto max-w-4xl px-6 pb-28">
        <h2 className="mb-6 text-xl font-semibold tracking-tight">How the website checker tests speed, mobile and SEO</h2>
        <ul className="grid gap-4 sm:grid-cols-3">
          {how.map((h) => (
            <li key={h.t} className="rounded-2xl border border-border bg-surface/80 p-5">
              <p className="font-medium">{h.t}</p>
              <p className="mt-2 text-sm leading-relaxed text-muted">{h.d}</p>
            </li>
          ))}
        </ul>
        <p className="mt-6 text-xs leading-relaxed text-muted">
          We keep the address you check and the result for a day, so a shared link opens instantly. We don&apos;t store anything else
          unless you ask us to email you.
        </p>
        <h2 className="mb-6 mt-14 text-xl font-semibold tracking-tight">Website checker questions</h2>
        <Accordion items={questions} />
      </section>
    </>
  );
}

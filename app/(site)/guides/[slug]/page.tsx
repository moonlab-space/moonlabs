import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PageHeader } from "@/components/PageHeader";
import { pictureFor } from "@/components/ui/Diorama";
import { CtaBanner } from "@/components/CtaBanner";
import { Accordion } from "@/components/ui/Accordion";
import { IconTile } from "@/components/ui/IconTile";
import { guides, relatedGuides } from "@/lib/content/guides";
import { createLinker, type TextPart } from "@/lib/content/internal-links";
import { serviceSeo } from "@/lib/content/seo-targets";
import { services, site } from "@/lib/site";
import { JsonLd, breadcrumbLd, faqLd, pageMeta, shareImage } from "@/lib/seo";

export const dynamicParams = false;

export function generateStaticParams() {
  return guides.map((g) => ({ slug: g.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const g = guides.find((x) => x.slug === slug);
  if (!g) return {};
  const meta = pageMeta(`/guides/${g.slug}`, g.title, g.description, pictureFor(`guide-${g.slug}`), {
    absoluteTitle: true,
    keywords: g.keywords,
  });
  return { ...meta, openGraph: { ...meta.openGraph, type: "article", publishedTime: g.published, modifiedTime: g.updated ?? g.published, authors: [site.founder] } };
}

const fmt = (d: string) => new Date(d + "T12:00:00").toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" });
function Rich({ parts }: { parts: TextPart[] }) {
  return (
    <>
      {parts.map((part, i) =>
        typeof part === "string" ? (
          part
        ) : (
          <Link key={i} href={part.href} className="text-accent underline underline-offset-4 hover:no-underline">
            {part.text}
          </Link>
        ),
      )}
    </>
  );
}

const anchor = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");

export default async function GuidePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const g = guides.find((x) => x.slug === slug);
  if (!g) notFound();
  const related = g.services.map((s) => services.find((x) => x.slug === s)).filter((s): s is (typeof services)[number] => Boolean(s));
  const others = relatedGuides(g, 3);
  // Worked out once, in reading order, so each page is linked from its first mention only.
  const link = createLinker(`/guides/${g.slug}`, [...g.intro, ...g.sections.flatMap((s) => [...s.paragraphs, ...(s.bullets ?? [])])].join("\n"));
  const intro = g.intro.map(link);
  const sections = g.sections.map((s) => ({ heading: s.heading, paragraphs: s.paragraphs.map(link), bullets: s.bullets?.map(link), table: s.table }));

  const articleLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: g.title,
    description: g.description,
    image: new URL(shareImage(pictureFor(`guide-${g.slug}`))[0].url, site.url).toString(),
    datePublished: g.published,
    dateModified: g.updated ?? g.published,
    author: { "@type": "Person", name: site.founder },
    publisher: { "@id": `${site.url}/#organization` },
    mainEntityOfPage: `${site.url}/guides/${g.slug}`,
    keywords: g.keywords.join(", "),
  };

  return (
    <>
      <JsonLd
        data={[
          articleLd,
          faqLd(g.faqs),
          breadcrumbLd([
            { name: "Home", path: "/" },
            { name: "Guides", path: "/guides" },
            { name: g.title, path: `/guides/${g.slug}` },
          ]),
        ]}
      />
      <PageHeader eyebrow={`Guide · ${fmt(g.published)} · ${g.readMinutes} min read`} title={g.title} intro={g.description} image={pictureFor(`guide-${g.slug}`)} />

      <div className="mx-auto grid max-w-6xl gap-12 px-6 pb-20 lg:grid-cols-[220px_minmax(0,1fr)]">
        <nav aria-label="On this page" className="hidden lg:block">
          <p className="mb-3 font-mono text-xs uppercase tracking-widest text-muted">On this page</p>
          <ol className="sticky top-28 space-y-1 text-sm">
            {g.sections.map((s) => (
              <li key={s.heading}>
                <a href={`#${anchor(s.heading)}`} className="block rounded-md px-2 py-1.5 text-muted transition-colors hover:bg-surface-2 hover:text-foreground">
                  {s.heading}
                </a>
              </li>
            ))}
          </ol>
        </nav>

        <article className="min-w-0 max-w-[46rem] text-[17px] leading-[1.75]">
          <p className="mb-8 text-sm text-muted">By{" "}
            <Link href="/about" className="text-foreground underline underline-offset-4 hover:no-underline">
              {site.founder}
            </Link>
            , founder of {site.name}
            {g.updated ? ` · Updated ${fmt(g.updated)}` : ""}
          </p>
          {intro.map((p, i) => (
            <p key={i} className="mb-5">
              <Rich parts={p} />
            </p>
          ))}
          {sections.map((s) => (
            <section key={s.heading} id={anchor(s.heading)} className="scroll-mt-28">
              <h2 className="mt-12 mb-4 text-2xl font-semibold tracking-tight">{s.heading}</h2>
              {s.paragraphs.map((p, i) => (
                <p key={i} className="mb-5 text-foreground/90">
                  <Rich parts={p} />
                </p>
              ))}
              {s.table && (
                <div className="mt-6 mb-6 overflow-x-auto" role="region" aria-label={s.heading} tabIndex={0}>
                  <table className="w-full border-collapse text-left text-[13px] leading-snug sm:text-sm">
                    <thead>
                      <tr className="border-b border-border">
                        {s.table.head.map((h, i) => (
                          <th key={i} scope="col" className="px-3 py-3 font-medium first:pl-0">
                            {h || <span className="sr-only">Topic</span>}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {s.table.rows.map(([label, ...cells]) => (
                        <tr key={label} className="border-b border-border align-top">
                          <th scope="row" className="py-3 pr-3 font-medium">{label}</th>
                          {cells.map((c, i) => (
                            <td key={i} className="px-3 py-3 opacity-80">{c}</td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
              {s.bullets && (
                <ul className="mb-6 space-y-2 pl-5">
                  {s.bullets.map((b, i) => (
                    <li key={i} className="list-disc marker:text-accent">
                      <Rich parts={b} />
                    </li>
                  ))}
                </ul>
              )}
            </section>
          ))}

          <h2 className="mt-14 mb-5 text-2xl font-semibold tracking-tight">Common questions</h2>
          <Accordion items={g.faqs} />

          {related.length > 0 && (
            <>
              <h2 className="mt-14 mb-5 text-2xl font-semibold tracking-tight">Related services</h2>
              <div className="grid gap-3 sm:grid-cols-2">
                {related.map((s) => (
                  <Link
                    key={s.slug}
                    href={`/services/${s.slug}`}
                    className="group flex items-center gap-4 rounded-2xl border border-border bg-surface/80 p-4 transition-colors hover:border-accent/40"
                  >
                    <IconTile slug={s.slug} size={40} />
                    <span className="min-w-0">
                      <span className="block font-medium">{serviceSeo[s.slug]?.heading ?? s.name}</span>
                      <span className="block text-sm text-muted">{s.short}</span>
                    </span>
                  </Link>
                ))}
              </div>
            </>
          )}
        </article>
      </div>

      {others.length > 0 && (
        <section className="mx-auto max-w-6xl px-6 pb-12">
          <p className="mb-4 font-mono text-xs uppercase tracking-widest text-moon">More guides</p>
          <div className="grid gap-4 md:grid-cols-3">
            {others.map((o) => (
              <Link key={o.slug} href={`/guides/${o.slug}`} className="rounded-2xl border border-border bg-surface/80 p-5 transition-colors hover:border-accent/40">
                <p className="font-medium">{o.title}</p>
                <p className="mt-1 text-sm text-muted">{o.readMinutes} min read</p>
              </Link>
            ))}
          </div>
        </section>
      )}

      <CtaBanner />
    </>
  );
}

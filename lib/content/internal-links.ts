// Internal linking for guides. Two jobs:
// 1. Paths written in the text ("/services/seo") become links whose text is the target's topic,
//    not a bare address, because link text tells readers and search engines what the page is about.
// 2. The first natural mention of a topic we have a page for links to that page.
import { guides } from "./guides";
import { serviceSeo } from "./seo-targets";

/** Phrase in the text -> page it should support. Longer phrases are tried first. */
const PHRASES: [string, string][] = [
  ["AI receptionist", "/services/voice-and-calls"],
  ["AI phone answering", "/services/voice-and-calls"],
  ["missed call text back", "/guides/missed-call-text-back-and-online-booking"],
  ["missed-call text back", "/guides/missed-call-text-back-and-online-booking"],
  ["speed to lead", "/guides/speed-to-lead"],
  ["lead follow-up", "/guides/lead-follow-up-sequence"],
  ["lead generation automation", "/services/sales-and-leads"],
  ["CRM automation", "/guides/crm-automation-small-business"],
  ["quote automation", "/guides/quote-automation-service-business"],
  ["send quotes", "/guides/quote-automation-service-business"],
  ["quotes", "/guides/quote-automation-service-business"],
  ["cold email", "/guides/cold-email-deliverability"],
  ["DMARC", "/guides/cold-email-deliverability"],
  ["automation cost", "/guides/business-automation-cost"],
  ["cost of automation", "/guides/business-automation-cost"],
  ["running costs", "/guides/business-automation-cost"],
  ["Shopify Flow", "/guides/shopify-automation-ideas"],
  ["marketing agency", "/industries/agencies"],
  ["agencies", "/industries/agencies"],
  ["website development", "/services/web-development"],
  ["mobile app", "/services/app-development"],
  ["sales automation", "/services/sales-and-leads"],
  ["customer service automation", "/services/customer-support"],
  ["AI chatbot", "/services/customer-support"],
  ["website chatbot", "/guides/ai-chatbot-for-website"],
  ["business process automation", "/services/business-process-automation"],
  ["workflow automation", "/services/business-process-automation"],
  ["business automation", "/services/business-process-automation"],
  ["invoice automation", "/services/finance-and-hr"],
  ["accounts payable automation", "/services/finance-and-hr"],
  ["marketing automation", "/services/marketing"],
  ["review requests", "/guides/get-more-google-reviews"],
  ["ecommerce automation", "/services/e-commerce"],
  ["Shopify automation", "/guides/shopify-automation-ideas"],
  ["abandoned cart", "/guides/abandoned-cart-recovery"],
  ["AI automation agency", "/guides/what-does-an-ai-automation-agency-do"],
  ["automation agency", "/guides/what-does-an-ai-automation-agency-do"],
  ["AI agents", "/guides/ai-agents-for-small-business"],
  ["AI agent", "/services/custom-build"],
  ["custom software", "/services/custom-build"],
  ["web development", "/services/web-development"],
  ["website redesign", "/guides/website-redesign-checklist"],
  ["web design trends", "/guides/web-design-trends-2027"],
  ["modern website", "/guides/web-design-trends-2027"],
  ["website audit", "/website-checker"],
  ["page speed", "/website-checker"],
  ["Core Web Vitals", "/guides/website-speed-core-web-vitals"],
  ["mobile app development", "/services/app-development"],
  ["cost of an app", "/guides/mobile-app-development-cost"],
  ["app development cost", "/guides/mobile-app-development-cost"],
  ["website speed", "/guides/website-speed-core-web-vitals"],
  ["slow website", "/guides/website-speed-core-web-vitals"],
  ["database", "/services/database-management"],
  ["web app", "/services/web-apps-and-saas"],
  ["client portal", "/services/web-apps-and-saas"],
  ["local SEO", "/services/seo"],
  ["SEO services", "/services/seo"],
  ["search engine optimization", "/services/seo"],
  ["SEO", "/services/seo"],
  ["restaurants", "/industries/restaurants"],
  ["restaurant", "/industries/restaurants"],
  ["logistics", "/industries/logistics"],
  ["delivery company", "/industries/logistics"],
  ["Google Business Profile", "/guides/google-business-profile-optimization"],
  ["Google Ads", "/services/paid-ads"],
  ["Meta ads", "/services/paid-ads"],
  ["Looker Studio", "/guides/power-bi-vs-looker-studio"],
  ["Data Studio", "/guides/power-bi-vs-looker-studio"],
  ["Power BI", "/guides/power-bi-vs-looker-studio"],
  ["dashboards", "/services/data-and-analytics"],
  ["payback", "/roi-calculator"],
  ["pays back", "/roi-calculator"],
  ["time saved", "/roi-calculator"],
  ["QuickBooks", "/integrations"],
  ["HubSpot", "/integrations"],
  ["automation audit", "/sample-audit"],
];

const MAX_AUTO_LINKS = 6;
const escape = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
const phrases = [...PHRASES].sort((a, b) => b[0].length - a[0].length);
const pathFor = new Map(phrases.map(([p, to]) => [p.toLowerCase(), to]));
const PHRASE_RE = new RegExp(`\\b(${phrases.map(([p]) => escape(p)).join("|")})\\b`, "gi");
const PATH_RE = /(\s+at\s+)?(\/(?:pricing|contact|about|website-checker|services\/[a-z0-9-]+|guides\/[a-z0-9-]+))/g;

/** Link text for guides whose title is a question and reads badly inside a sentence. */
const LABELS: Record<string, string> = {
  "what-does-an-ai-automation-agency-do": "what an AI automation agency does",
  "business-automation-cost": "business automation cost guide",
  "small-business-website-cost": "small business website cost guide",
  "crm-automation-small-business": "CRM automation workflows",
  "invoice-automation-small-business": "invoice automation guide",
  "power-bi-vs-looker-studio": "Looker Studio vs Power BI comparison",
  "small-business-dashboard": "small business dashboard guide",
  "mobile-app-development-cost": "mobile app development cost guide",
  "website-redesign-checklist": "website redesign checklist",
  "website-speed-core-web-vitals": "Core Web Vitals and website speed guide",
  "lead-follow-up-sequence": "automated lead follow-up guide",
  "shopify-automation-ideas": "Shopify automation ideas",
  "quote-automation-service-business": "quote automation guide",
  "cold-email-deliverability": "cold email deliverability guide",
  "website-accessibility-small-business": "website accessibility checklist",
  "web-design-trends-2027": "web design trends for 2027",
  "ai-chatbot-for-website": "AI chatbot setup guide",
  "missed-call-text-back-and-online-booking": "missed call text back guide",
};

/** Readable link text for a path. */
export function linkLabel(path: string): string {
  if (path === "/contact") return "our contact page";
  if (path === "/pricing") return "our pricing page";
  if (path === "/about") return "our about page";
  if (path === "/website-checker") return "our free website checker";
  const slug = path.split("/")[2];
  if (path.startsWith("/services/")) return serviceSeo[slug]?.heading ?? slug.replace(/-/g, " ");
  if (LABELS[slug]) return LABELS[slug];
  const guide = guides.find((g) => g.slug === slug);
  return guide ? guide.title.split(":")[0] : slug.replace(/-/g, " ");
}

export type TextPart = string | { href: string; text: string };

/**
 * Returns a function that splits text into plain strings and links. Keep one per page: it
 * remembers which pages are already linked, so each target gets at most one automatic link.
 */
export function createLinker(selfPath: string, allText: string) {
  const used = new Set<string>([selfPath, ...[...allText.matchAll(PATH_RE)].map((m) => m[2])]);
  let auto = 0;

  const phraseLink = (text: string): TextPart[] => {
    if (auto >= MAX_AUTO_LINKS) return [text];
    for (const m of text.matchAll(PHRASE_RE)) {
      const href = pathFor.get(m[1].toLowerCase());
      if (!href || used.has(href)) continue;
      used.add(href);
      auto++;
      return [text.slice(0, m.index), { href, text: m[1] }, text.slice(m.index + m[1].length)];
    }
    return [text];
  };

  return (text: string): TextPart[] => {
    const parts: TextPart[] = [];
    let last = 0;
    for (const m of text.matchAll(PATH_RE)) {
      const [whole, at, href] = m;
      const page = ["/contact", "/pricing", "/about", "/website-checker"].includes(href);
      // "the free audit at /contact" -> "... on our contact page"; "operations at /services/x" -> "operations (Topic)".
      const before = text.slice(last, m.index);
      const isAt = Boolean(at) && !page && / is$/.test(before); // "Our checklist is at /x" -> "Our checklist: X"
      parts.push(isAt ? before.replace(/ is$/, ": ") : before + (at ? (page ? " on " : " (") : ""));
      const label = linkLabel(href);
      if (LABELS[href.split("/")[2]] && !label.startsWith("what") && !at) parts.push("our "); // "as in our invoice automation guide"
      parts.push({ href, text: label });
      if (at && !page && !isAt) parts.push(")");
      last = m.index + whole.length;
    }
    parts.push(text.slice(last));
    // One automatic link per paragraph at most, and none in paragraphs that already have a link.
    return (parts.length > 1 ? parts : phraseLink(text)).filter((p) => p !== "");
  };
}

// Pages Google already shows at positions 11 to 20 (Search Console, December 2026).
// Each entry puts the page's main phrase in the first paragraph and the related searches in
// the subheadings, and adds the information the current top results leave out.
import type { Guide, GuideSection } from "./guides";

export type PageTwoUpdate = {
  updated: string;
  title?: string;
  description?: string;
  keywords?: string[];
  /** Replaces the first paragraph. */
  lead?: string;
  /** Old heading -> new heading. */
  headings?: Record<string, string>;
  /** New sections, placed after the section with this (new) heading, or first when `after` is missing. */
  add?: { after?: string; section: GuideSection }[];
  faqs?: Guide["faqs"];
};

const updated = "2026-12-28";

export const pageTwoUpdates: Record<string, PageTwoUpdate> = {
  "power-bi-vs-looker-studio": {
    updated,
    description:
      "Looker Studio vs Power BI for small businesses: current prices, chart and data differences, how Looker and Data Studio fit in, and which one to choose.",
    lead:
      "Looker Studio vs Power BI comes down to the tools you already use. Choose Looker Studio if you work mostly in Google tools and want free, quick dashboards. Choose Power BI if you use Microsoft 365, need to join many tables or want finer control over calculations. For most small businesses either one can do the job.",
    headings: {
      "What they really cost": "Looker Studio vs Power BI pricing",
      "Which is better for marketing reporting?": "Looker Studio or Power BI: which is better for marketing reporting?",
      "Data visualization: what each one can show": "Data visualization capabilities: Looker Studio vs Power BI",
      "How to choose in five minutes": "Power BI vs Looker Studio: how to choose in five minutes",
    },
  },
  "website-speed-core-web-vitals": {
    updated,
    title: "Core Web Vitals Explained: LCP, INP, CLS and Website Speed",
    lead:
      "Core Web Vitals are the three website speed and stability scores Google collects from real visitors: how fast the main content appears (LCP), how quickly the page responds to taps and clicks (INP) and how much it jumps around while loading (CLS). Passing them helps users and is a minor part of Google's page experience signals.",
    headings: {
      "What Core Web Vitals are": "What are Core Web Vitals?",
      "LCP: Largest Contentful Paint": "LCP (Largest Contentful Paint): loading speed",
      "INP: Interaction to Next Paint": "INP (Interaction to Next Paint): response speed",
      "CLS: Cumulative Layout Shift": "CLS (Cumulative Layout Shift): visual stability",
      "How to test your site": "How to test Core Web Vitals and website speed",
      "Common fixes that work": "How to improve Core Web Vitals: fixes that work",
      "Platform tips: WordPress, Shopify, builders": "Core Web Vitals on WordPress, Shopify and website builders",
    },
    add: [
      {
        after: "What are Core Web Vitals?",
        section: {
          heading: "Good and poor Core Web Vitals scores",
          paragraphs: [
            "These are Google's published limits, checked in December 2026. A page passes when at least 75% of real visits are in the good range for all three, measured separately on phones and computers.",
          ],
          table: {
            head: ["Score", "Good", "Needs improvement", "Poor", "What a visitor notices"],
            rows: [
              ["LCP", "2.5 seconds or less", "2.5 to 4 seconds", "Over 4 seconds", "Staring at a blank or half-loaded page"],
              ["INP", "200 ms or less", "200 to 500 ms", "Over 500 ms", "Tapping a button and nothing happens"],
              ["CLS", "0.1 or less", "0.1 to 0.25", "Over 0.25", "Text jumps and they tap the wrong thing"],
            ],
          },
        },
      },
      {
        after: "How to test Core Web Vitals and website speed",
        section: {
          heading: "Why your PageSpeed score and Core Web Vitals disagree",
          paragraphs: [
            "The big number in PageSpeed Insights is a lab score: one simulated visit on a set phone and connection. Core Web Vitals come from real Chrome users over the last 28 days. A page can score 95 in the lab and still fail with real visitors on old phones, or score 60 and pass.",
            "Use the real-user data to decide whether you have a problem, and the lab report to find its cause. After a fix, the lab score moves at once, while the real-user data takes up to 28 days to catch up fully. A small site may have no real-user data at all, because Google needs enough visits first. In that case the lab report is all you have.",
          ],
        },
      },
    ],
    faqs: [
      {
        q: "What is a good Core Web Vitals score?",
        a: "LCP of 2.5 seconds or less, INP of 200 milliseconds or less and CLS of 0.1 or less, for at least 75% of visits. All three have to be good for the page to pass.",
        link: { href: "/website-checker", label: "Check your scores free" },
      },
      {
        q: "Is there a Core Web Vitals API?",
        a: "Yes. The Chrome UX Report API returns real-user scores for a page or a whole site, and the PageSpeed Insights API returns those plus a lab test. Both are free with a Google API key, within daily limits.",
      },
    ],
  },
  "business-automation-cost": {
    updated,
    title: "Business Automation Cost in 2027: Pricing Explained",
    description:
      "Business automation cost in 2027: real fixed prices, monthly plans, hourly rates, the running costs people forget, and a simple sum to check the payback.",
    lead:
      "Business automation cost depends on how many tools are connected, how messy the data is and whether AI is involved. As a real example, our own prices are from $349 for one automation, usually $900 to $3,500 for a larger workflow, and $199 or $399 a month for a plan. This guide breaks the number down into parts you can check for your own business.",
    headings: {
      "What drives the cost of an automation": "What drives business automation cost",
      "The three ways automation is sold": "Automation pricing models: project, monthly or hourly",
      "The running costs people forget": "Automation running costs people forget",
      "How to work out whether it pays back": "Automation ROI: how to work out whether it pays back",
      "What to ask an agency before signing": "What to ask an automation agency before signing",
    },
    add: [
      {
        section: {
          heading: "Business automation pricing at a glance",
          paragraphs: [
            "Most price guides give a range so wide it does not help. These are our own public prices, so you have real numbers to compare a quote with. Other agencies charge more or less.",
          ],
          table: {
            head: ["What you buy", "Moonlab price", "Fits when"],
            rows: [
              ["One automation", "From $349, one time", "One clear task, such as replying to new enquiries"],
              ["Larger workflow", "Usually $900 to $3,500, one time", "Several tools, approvals or an AI step"],
              ["Care plan", "$199 a month", "You want monitoring and fixes for what is already running"],
              ["Monthly build plan", "$399 a month", "You have a list, and want one new automation a month"],
              ["Hourly", "$35 an hour", "Small fixes or work nobody can scope yet"],
            ],
          },
        },
      },
    ],
    faqs: [
      {
        q: "How much does business automation cost for a small business?",
        a: "Plan for three numbers: the build, the tools and the care. With us a single automation starts from $349 one time. Tool subscriptions are paid to the vendors and depend on how often it runs. Monitoring and fixes are $199 a month if you want them.",
        link: { href: "/pricing", label: "See all prices" },
      },
    ],
  },
  "shopify-automation-ideas": {
    updated,
    title: "15 Shopify Automation Ideas: Flow and App Workflows",
    keywords: ["shopify automation ideas", "shopify automation", "shopify flow examples", "automate shopify orders", "shopify workflow automation"],
    lead:
      "The best Shopify automation ideas start with jobs you repeat every day: tagging orders, flagging risky ones, low-stock alerts and asking for reviews. Shopify Flow and a few apps cover most of them without code. The table below lists 15, with what starts each one and what it does.",
    headings: {
      "What Shopify Flow is, and when apps fit better": "Shopify Flow or an app: which one to use",
      "Order automations": "Shopify order automation ideas",
      "Stock and product automations": "Shopify inventory automation ideas",
      "Fraud review without false alarms": "Shopify fraud review without false alarms",
      "Customer and marketing automations": "Shopify marketing automation ideas",
      "Reporting and admin automations": "Shopify reporting and admin automation",
    },
    add: [
      {
        section: {
          heading: "15 Shopify automation ideas at a glance",
          paragraphs: ["Start with two or three from the top. They only touch your own team, so a mistake never reaches a customer."],
          table: {
            head: ["Idea", "What starts it", "What it does", "Usual tool"],
            rows: [
              ["1. Tag special orders", "New order", "Adds a tag for gift, preorder or international", "Flow"],
              ["2. Late order alert", "Order not shipped after a set time", "Messages the team", "Flow"],
              ["3. Low stock alert", "Stock drops below your limit", "Messages you or the supplier", "Flow"],
              ["4. High-value order alert", "Order above a set total", "Posts to team chat", "Flow"],
              ["5. Fraud check", "High risk order", "Holds it and asks a person", "Flow"],
              ["6. Hide sold-out products", "Stock reaches zero", "Unpublishes until restocked", "Flow"],
              ["7. Missing details check", "Product added", "Flags missing photo or weight", "Flow"],
              ["8. Repeat buyer tag", "Second order", "Adds a customer tag", "Flow"],
              ["9. Abandoned checkout", "Checkout left unpaid", "Sends a reminder email", "Email app"],
              ["10. Review request", "Order delivered", "Asks for a review", "Review app"],
              ["11. Win-back message", "No order for months", "Sends an offer", "Email app"],
              ["12. Welcome email", "New subscriber", "Introduces the shop", "Email app"],
              ["13. Accounting sync", "Order paid", "Creates the entry in your books", "Automation platform"],
              ["14. Reorder sheet", "Low stock", "Adds a row for the buyer", "Automation platform"],
              ["15. Weekly summary", "Monday morning", "Sends sales, refunds and top products", "Report or sheet"],
            ],
          },
        },
      },
    ],
    faqs: [
      {
        q: "What should I automate first in my Shopify store?",
        a: "Start with an internal alert: orders not shipped after two days, or stock below a set level. They are quick to build, save checking the admin all day, and cannot send anything wrong to a customer.",
        link: { href: "/services/e-commerce", label: "Shopify automation done for you" },
      },
    ],
  },
  "cold-email-deliverability": {
    updated,
    title: "Cold Email Deliverability: SPF, DKIM, DMARC and Rules",
    description:
      "Cold email deliverability in plain steps: SPF, DKIM and DMARC, the Gmail, Yahoo and Outlook sender rules side by side, warm-up, list cleaning and the law.",
    keywords: ["cold email deliverability", "spf dkim dmarc setup", "gmail yahoo outlook sender requirements", "email warm up", "avoid spam folder cold email"],
    headings: {
      "Authenticate your domain: SPF, DKIM, DMARC": "SPF, DKIM and DMARC setup for cold email",
      "Gmail and Yahoo bulk-sender rules": "Gmail and Yahoo bulk sender rules in detail",
      "Use a separate sending domain and warm it up": "Cold email domain setup and warm-up",
      "Keep volumes sane": "How many cold emails to send a day",
      "List hygiene": "Clean your list to protect deliverability",
      "Write email that deserves a reply": "Write cold emails that avoid the spam folder",
      "Legal basics: CAN-SPAM, PECR and GDPR": "Is cold email legal? CAN-SPAM, PECR and GDPR",
    },
    add: [
      {
        after: "SPF, DKIM and DMARC setup for cold email",
        section: {
          heading: "Gmail, Yahoo and Outlook sender requirements compared",
          paragraphs: [
            "Many guides still stop at Gmail and Yahoo. Microsoft added its own rules for Outlook.com, Hotmail and Live addresses in May 2025. The strict rules are aimed at high-volume senders, but meeting them helps everyone. Providers change these, so check their current pages before a large send.",
          ],
          table: {
            head: ["Requirement", "Gmail", "Yahoo", "Outlook.com"],
            rows: [
              ["Who the strict rules cover", "About 5,000 or more messages a day", "Bulk senders, no fixed number", "More than 5,000 messages a day"],
              ["SPF and DKIM", "Both", "Both", "Both"],
              ["DMARC record", "Yes, p=none is enough", "Yes, p=none is enough", "Yes, p=none is enough"],
              ["One-click unsubscribe", "Yes, for marketing mail", "Yes, for marketing mail", "A clear, working unsubscribe is advised"],
              ["Spam complaints", "Aim for under 0.1%, avoid reaching 0.3%", "Stay under 0.3%", "Keep complaints and bounces low"],
            ],
          },
        },
      },
    ],
    faqs: [
      {
        q: "Does Outlook require SPF, DKIM and DMARC?",
        a: "Yes, for domains sending more than 5,000 messages a day to Outlook.com, Hotmail and Live addresses. The rule started in May 2025. Smaller senders should set them up too, because unauthenticated mail is treated with more suspicion everywhere.",
      },
    ],
  },
  "ai-automation-for-small-business": {
    updated,
    description:
      "AI automation for small business in practice: the jobs it handles well, what to keep a person on, how to pick a first task and how to judge the payback.",
    lead:
      "AI automation for small business means handing the routine part of a job, such as answering new enquiries, sorting email or entering invoices, to software that can read and write text. If you run a business with 2 to 50 people, the useful question is which weekly jobs a machine could do, and which it should stay away from. This guide answers that in plain terms.",
  },
  "quote-automation-service-business": {
    updated,
    title: "Quote Automation for Service Businesses: Request to Reply",
    description:
      "Quote automation for trades and service businesses: collect quote requests, draft the quote from a template, approve the price yourself and follow up.",
    keywords: ["quote automation", "quote request automation", "automated quotes service business", "quote follow up", "quoting software small business"],
    lead:
      "Quote automation means the quote request, the draft and the follow-up happen on their own, while you still set the price. Collect the job details with a short form, fill a template from them, check the price yourself and send it the same day. The first business to reply with a clear quote often wins the job.",
    headings: {
      "Why speed matters in quoting": "Why faster quotes win more jobs",
      "Collect the right details up front": "Quote request automation: collect the right details",
      "Build quote templates": "Quote templates that fill themselves in",
      "Automate the draft, not the decision": "Automate the quote draft, not the price",
      "Make accepting easy": "Make the quote easy to accept",
      "Follow up without nagging": "Automated quote follow-up without nagging",
    },
    add: [
      {
        after: "Why faster quotes win more jobs",
        section: {
          heading: "What to automate in a quote, and what to keep",
          paragraphs: ["An AI step can read a messy request and write a polite reply. It should never invent a price. Take prices from your own list, and have a person approve every quote."],
          table: {
            head: ["Step", "Automate it?", "How"],
            rows: [
              ["Catch the request", "Yes", "Form, email and missed calls all land in one list"],
              ["Ask for missing details", "Yes", "Automatic message asking for photos, size or postcode"],
              ["Draft the quote", "Yes", "Template filled from the request and your price list"],
              ["Set the price", "No", "You check it, because every job has surprises"],
              ["Send and record it", "Yes", "Sent on your approval and saved to the customer"],
              ["Follow up", "Yes", "Two or three polite messages that stop on a reply"],
              ["Agree changes", "No", "Call the customer"],
            ],
          },
        },
      },
    ],
    faqs: [
      {
        q: "What is quote request automation?",
        a: "It is software that catches every quote request from your forms, email and calls, asks for missing details, prepares a draft and reminds you to approve it. You still decide the price.",
        link: { href: "/services/sales-and-leads", label: "Quote and lead automation" },
      },
    ],
  },
  "lead-follow-up-sequence": {
    updated,
    title: "Automated Lead Follow-Up: Sequence, Timing and Templates",
    description:
      "Automated lead follow-up for service businesses: a 14-day sequence, when to email, text or call, five templates to copy, and the rules that make it stop.",
    keywords: ["automated lead follow-up", "lead follow up sequence", "automated lead follow-up for service businesses", "event lead follow up", "follow up email templates"],
    lead:
      "Automated lead follow-up is a short series of polite messages over about two weeks, mixing email, text and a call, that sends itself and stops the moment the person replies. For service businesses, most lost jobs end in silence rather than a clear no, so a simple sequence recovers work you would otherwise forget.",
    headings: {
      "Principles of a follow-up that works": "What makes a lead follow-up work",
      "A timing plan": "Lead follow-up sequence: a 14-day timing plan",
      "Template 1: the acknowledgement": "Follow-up template 1: the acknowledgement",
      "Templates 2 and 3: the check-ins": "Follow-up templates 2 and 3: the check-ins",
      "Templates 4 and 5: the value add and the close": "Follow-up templates 4 and 5: the value add and the close",
      "Automating the sequence": "How to automate lead follow-up",
    },
    add: [
      {
        after: "How to automate lead follow-up",
        section: {
          heading: "What we learned building our own lead follow-up system",
          paragraphs: [
            "We run our own system, LeadPilot, which finds leads, writes the first message and follows up. The hard part was not sending messages. It was making sure the wrong one never goes out.",
          ],
          bullets: [
            "Check for a reply right before every send, not once a day. People answer at awkward moments.",
            "Give each lead one owner. When two copies of a system work on the same list, a lead can be handled twice.",
            "Alert a person when something fails. A follow-up system that stops quietly looks the same as a slow week.",
          ],
        },
      },
      {
        after: "Follow-up templates 4 and 5: the value add and the close",
        section: {
          heading: "Event lead follow-up: after a trade show or open day",
          paragraphs: [
            "People you meet at an event forget you quickly, so shorten the plan. Write one line about each conversation on the day, because that line is what makes the message personal.",
          ],
          bullets: [
            "Same day or next morning: \"Hi [Name], good to meet you at [event]. You mentioned [their problem]. Here is [the thing you promised].\"",
            "Day 3: one question that is easy to answer, or a link to book a call.",
            "Day 7: a short closing note. After that, only contact people who agreed to hear from you.",
          ],
        },
      },
    ],
    faqs: [
      {
        q: "How does automated lead follow-up work for service businesses?",
        a: "A new enquiry or a sent quote starts it. The system sends the first reply, waits, checks whether the person has answered, and sends the next message or gives you a task to call. A reply, a booking or a no stops it.",
        link: { href: "/services/sales-and-leads", label: "Lead follow-up set up for you" },
      },
    ],
  },
};

/** Applies a page's update. Unknown headings throw, so a renamed section cannot go unnoticed. */
export function applyPageTwo(g: Guide): Guide {
  const u = pageTwoUpdates[g.slug];
  if (!u) return g;
  for (const old of Object.keys(u.headings ?? {}))
    if (!g.sections.some((s) => s.heading === old)) throw new Error(`page-two: no heading "${old}" in ${g.slug}`);
  const sections = g.sections.map((s) => ({ ...s, heading: u.headings?.[s.heading] ?? s.heading }));
  for (const { after, section } of u.add ?? []) {
    const at = after ? sections.findIndex((s) => s.heading === after) : -1;
    if (after && at < 0) throw new Error(`page-two: no heading "${after}" in ${g.slug}`);
    sections.splice(at + 1, 0, section);
  }
  const words = [...g.intro, ...sections.flatMap((s) => [...s.paragraphs, ...(s.bullets ?? []), ...(s.table?.rows.flat() ?? [])])].join(" ").split(/\s+/).length;
  return {
    ...g,
    title: u.title ?? g.title,
    description: u.description ?? g.description,
    keywords: u.keywords ?? g.keywords,
    updated: u.updated,
    readMinutes: Math.max(g.readMinutes, Math.round(words / 230)),
    intro: u.lead ? [u.lead, ...g.intro.slice(1)] : g.intro,
    sections,
    faqs: [...(u.faqs ?? []), ...g.faqs],
  };
}

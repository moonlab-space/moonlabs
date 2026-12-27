// One in-depth guide for people comparing agencies ("what does an ai automation agency do",
// "how much do ai automation agencies charge", "is an ai automation agency worth it").
import type { Guide } from "./guides";

export const agencyGuide: Guide = {
  slug: "what-does-an-ai-automation-agency-do",
  title: "What Does an AI Automation Agency Do? Costs and Red Flags",
  description:
    "What an AI automation agency does week by week, what it charges, when you do not need one, and the questions and red flags to check before you sign.",
  published: "2026-12-26",
  readMinutes: 7,
  keywords: [
    "ai automation agency",
    "what does an ai automation agency do",
    "how much do ai automation agencies charge",
    "is an ai automation agency worth it",
    "ai automation agency for small business",
  ],
  intro: [
    "An AI automation agency finds the repeated work in your business and builds software that does it for you. In practice that means connecting the tools you already use, adding AI only where something has to read or write text, testing it, and keeping it running.",
    "Search for the term and most of what you find is about starting an agency. This guide is for the other side: the owner deciding whether to hire one. We run an agency ourselves, so read it with that in mind. We have included the cases where you should not hire us or anyone else.",
  ],
  sections: [
    {
      heading: "What the work looks like",
      paragraphs: [
        "A normal project is less exciting than the adverts suggest, and that is a good sign. Most of the time goes on understanding the task and handling the odd cases, not on the AI.",
      ],
      bullets: [
        "Audit. Someone asks how the job is done today, how often, by whom and what goes wrong. You should leave this step with a short list ranked by hours saved.",
        "Scope. One task is written down as a trigger, steps, exceptions and a result, with a price and a date.",
        "Build. The tools are connected in your own accounts. AI steps get limits on what they may say or do.",
        "Test. It runs on real past examples, next to the person who does the job now, until the results match.",
        "Handover. You get the logins, a plain description of how it works and a way to switch it off.",
        "Care. Someone watches for failures, because connected tools change and break things.",
      ],
    },
    {
      heading: "What we learned building our own system",
      paragraphs: [
        "Before selling this work we built LeadPilot, the system we use for our own outreach. It collects leads, drafts a first message with AI and sends it, on a server that runs day and night. Three lessons from it shape how we build for other people.",
      ],
      bullets: [
        "The AI was the easy part. Most of the effort went into duplicates, timeouts, failed logins and two machines trying to do the same job.",
        "It needs to tell you when it stops. A silent failure looks exactly like a quiet day, so we added alerts for the events that matter.",
        "Sync can destroy good data. In one handover between machines, older copies overwrote newer messages. Since then we decide which side is allowed to change what before we connect two systems.",
      ],
    },
    {
      heading: "How much AI automation agencies charge",
      paragraphs: [
        "There is no standard rate. Agencies charge per project, per month or per hour, and a quote mostly reflects how many tools are involved, how messy the data is and how many exceptions need a person.",
        "Our own prices are public, so you can use them as one point of comparison: a single automation starts from $349 one-time, larger workflows usually cost $900 to $3,500, monthly plans are $199 for care and $399 with one new automation each month, and open-ended work is $35 an hour. The details are at /pricing.",
        "Whatever the quote, ask for the running costs too. Tool subscriptions, text messages and AI usage are billed by other companies every month. We break these down in /guides/business-automation-cost.",
      ],
    },
    {
      heading: "When it is worth it, and when it is not",
      paragraphs: [
        "It is usually worth it when a task happens every week, follows a pattern, takes hours of someone's time, and lives in tools that can be connected. Use one sum: hours saved a week, times what an hour costs you, times 52. Compare it with the build price plus a year of running costs.",
        "You probably do not need an agency in these cases.",
      ],
      bullets: [
        "The tool you already pay for can do it. Check the automation settings in your CRM, booking or accounting software first.",
        "It is one simple connection. You can build that yourself in an afternoon with Zapier or Make. See /guides/zapier-vs-make-vs-n8n.",
        "The process changes every week. Settle how the job should be done before you automate it.",
        "It happens a few times a year. A checklist is cheaper.",
      ],
    },
    {
      heading: "Questions to ask before you sign",
      paragraphs: ["Good answers are short and specific. Take notes and compare them side by side."],
      bullets: [
        "Whose accounts will this be built in, and what do I keep if we stop working together?",
        "Can you show me something you built that is running today?",
        "What happens when the AI is wrong? Who sees it, and before or after the customer does?",
        "What data goes to the AI provider, and can sensitive details be removed first?",
        "What will it cost every month after launch, including other companies' tools?",
        "Who fixes it when a connected tool changes, and how quickly?",
      ],
    },
    {
      heading: "Red flags",
      paragraphs: ["Any one of these is a reason to slow down."],
      bullets: [
        "Guaranteed revenue or a guaranteed number of leads.",
        "A price before anyone has asked how the job is done today.",
        "Everything is built in the agency's account and you only rent access.",
        "AI that sends money, refunds or promises to customers with no approval step.",
        "Case studies with big percentages and no way to check them.",
      ],
    },
    {
      heading: "How to start small",
      paragraphs: [
        "Pick one task, not a transformation. Good first projects are an instant reply to new enquiries, reminders for appointments, or getting invoice details out of email. Run it for a month, check the hours saved, then decide on the next one.",
        "If you want a second opinion on which task to pick, the free 30-minute audit at /contact gives you a ranked list, and you can take that list to any agency.",
      ],
    },
  ],
  faqs: [
    {
      q: "Is an AI automation agency worth it for a small business?",
      a: "It is when one repeated task costs more in staff time each year than the build and running costs. If the numbers only work with optimistic guesses, wait or start with a tool you can set up yourself.",
    },
    {
      q: "Are AI automation agencies legit?",
      a: "Many are, and some are new sellers with no working examples. Ask to see something running, insist on your own accounts, and start with one small fixed-price project.",
    },
    {
      q: "What is the difference between an AI automation agency and a software company?",
      a: "An automation agency mostly connects tools you already have and adds AI steps. A software company builds new applications from scratch. Some firms, including ours, do both.",
    },
    {
      q: "How long does an automation project take?",
      a: "A single standard automation usually takes one to two weeks from the first call to running. Projects with several tools, AI steps or approvals take longer, and the date should be in the written scope.",
    },
  ],
  services: ["business-process-automation", "custom-build", "sales-and-leads"],
  category: "Automation & AI",
};

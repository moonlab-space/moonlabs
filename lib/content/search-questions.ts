// Answers to questions people really type into Google (US autocomplete, December 2026;
// collected with moonlab-seo/questions.py). Shown on the matching service page or guide.
import type { AccordionItem } from "@/components/ui/Accordion";

export const serviceQuestions: Record<string, AccordionItem[]> = {
  "voice-and-calls": [
    {
      q: "How much does an AI receptionist cost?",
      a: "There are two parts: the one-time setup of the call flow, and the monthly bill from the phone and AI provider, which usually depends on how many minutes you use. Our setup is a fixed price agreed after a free audit, and you pay the provider directly from your own account.",
      link: { href: "/guides/ai-receptionist-small-business", label: "What an AI receptionist costs and does" },
    },
    {
      q: "How does an AI receptionist work?",
      a: "It answers the call, turns speech into text, works out what the caller needs from the information you approved, and replies in a natural voice. It can check your calendar, book a slot, take a message or pass the call to a person.",
    },
    {
      q: "Can AI replace a receptionist?",
      a: "Not fully. It is good at routine calls, after-hours calls and several calls at once. People are better with upset callers, unusual requests and visitors at the desk. Most small businesses use it for the calls nobody could pick up.",
    },
    {
      q: "How does missed call text back work?",
      a: "When a call goes unanswered, your phone system tells an automation, which sends the caller a short text from your business number with a way to reply or book. In the US the number has to be registered for business texting first.",
      link: { href: "/guides/missed-call-text-back-and-online-booking", label: "Missed call text back guide" },
    },
  ],
  "sales-and-leads": [
    {
      q: "What is CRM automation?",
      a: "It means the CRM updates itself: new enquiries are added, given an owner, followed up and moved between stages by rules, so nobody retypes the same details.",
      link: { href: "/guides/crm-automation-small-business", label: "10 CRM automation workflows" },
    },
    {
      q: "What is lead generation automation?",
      a: "It is software that finds or collects potential customers, adds their contact details, sends the first message and follows up. A person still decides who to target and handles the replies.",
    },
    {
      q: "How fast should you reply to a new lead?",
      a: "As fast as you can, ideally within minutes, because people often contact several companies at once. An automatic first reply buys time until a person can answer properly.",
      link: { href: "/guides/speed-to-lead", label: "How to improve speed to lead" },
    },
  ],
  "customer-support": [
    {
      q: "How do I add an AI chatbot to my website?",
      a: "Choose a chatbot tool, give it your approved answers and pages, set when it should hand over to a person, then paste its script tag into your site. Test it with real customer questions before you switch it on for everyone.",
      link: { href: "/guides/ai-chatbot-for-website", label: "AI chatbot setup guide" },
    },
    {
      q: "What is customer service automation?",
      a: "It is using software for the repeated parts of support: answering common questions, sorting and tagging messages, sending order updates and passing urgent cases to the right person.",
    },
    {
      q: "What should stay with a person?",
      a: "Complaints, refunds outside your rules, anything legal or medical, and any customer who asks for a human. Automation should make those cases reach your team sooner.",
    },
  ],
  "business-process-automation": [
    {
      q: "What is business process automation?",
      a: "Business process automation means software carries out the repeated steps of a job, such as moving data between tools, asking for an approval or sending a report. People keep the decisions.",
      link: { href: "/guides/business-process-automation-guide", label: "How to map and automate a process" },
    },
    {
      q: "What is workflow automation?",
      a: "It is one trigger followed by set steps. For example, a form is submitted, the details go into your CRM, a reply is sent and the right person gets a task.",
      link: { href: "/guides/workflow-automation-examples", label: "20 workflow automation examples" },
    },
    {
      q: "Is workflow automation the same as AI?",
      a: "No. Most workflow automation is plain rules. AI is one step you add when something has to read or write free text, such as sorting an email or drafting a reply.",
    },
    {
      q: "How do I start automating a workflow?",
      a: "Pick one task that happens every week, write it as \"when this happens, do that\", list the tools it touches, then build and test that single task before adding more.",
    },
  ],
  "finance-and-hr": [
    {
      q: "What is invoice automation?",
      a: "Software reads incoming invoices, takes out the supplier, amount and due date, checks them, and enters them in your accounting tool for approval. It can also send your own invoices and reminders.",
      link: { href: "/guides/invoice-automation-small-business", label: "Invoice automation guide" },
    },
    {
      q: "How does accounts payable automation work?",
      a: "Bills arrive by email or upload, the data is extracted and matched to a purchase order if there is one, and the bill goes to the right person to approve. Payment only happens after that approval.",
      link: { href: "/guides/accounts-payable-automation", label: "Accounts payable automation explained" },
    },
    {
      q: "How much does AP automation cost?",
      a: "You pay for the software plan, any charge per document, and the setup. Our setup for a single automation starts from $349, and the fixed price is agreed before work begins. Software prices depend on the vendor and your invoice volume.",
    },
  ],
  marketing: [
    {
      q: "What is marketing automation?",
      a: "It is software that sends the right message when something happens, such as a welcome email after a sign-up or a review request after a job, without someone doing it by hand each time.",
      link: { href: "/guides/email-marketing-automation", label: "Four email flows to build first" },
    },
    {
      q: "What are examples of marketing automation?",
      a: "Common ones are welcome emails, quote follow-ups, abandoned cart reminders, review requests, scheduled social posts and a weekly results report.",
    },
  ],
  "e-commerce": [
    {
      q: "What can you automate in Shopify?",
      a: "Order tagging, low-stock alerts, shipping updates, abandoned cart reminders, supplier orders and daily sales reports are common starting points. Shopify Flow covers some of it, and other tools connect the rest.",
      link: { href: "/guides/shopify-automation-ideas", label: "Shopify automation ideas" },
    },
    {
      q: "Is Shopify automation legit?",
      a: "Automating tasks in a store you run is normal. Be careful with offers of a \"done for you automated store\" that promise passive income. That is a different thing, and we do not sell it.",
    },
  ],
  "custom-build": [
    {
      q: "What does an AI automation agency do?",
      a: "It finds the repeated work in your business, builds software that does it, connects the tools you already use, tests it and looks after it. The good ones also tell you what is not worth automating.",
      link: { href: "/guides/what-does-an-ai-automation-agency-do", label: "What an AI automation agency does" },
    },
    {
      q: "What is an AI agent for a small business?",
      a: "An AI agent is a program that is given a goal and a few approved tools, such as your calendar and inbox, and works out the steps itself. Good first uses are sorting enquiries, booking calls and preparing drafts for a person to approve.",
      link: { href: "/guides/ai-agents-for-small-business", label: "AI agents: what works today" },
    },
  ],
  "web-development": [
    {
      q: "How much does a small business website cost?",
      a: "Our websites start from $900 at a fixed price, paid in milestones. The number of pages, who writes the content, online booking or payments, and custom design all move the price up.",
      link: { href: "/guides/small-business-website-cost", label: "What drives small business website cost" },
    },
    {
      q: "What should a small business website include?",
      a: "What you do and where, clear prices or a way to get a quote, proof such as real photos and reviews, contact details on every page, and one obvious next step like calling or booking.",
    },
    {
      q: "How do I redesign a website without losing SEO?",
      a: "List your current pages and which ones bring visitors, keep their addresses where you can, set up a 301 redirect for every address that changes, keep the useful content, and check Search Console for errors after launch.",
      link: { href: "/guides/website-redesign-checklist", label: "Website redesign checklist" },
    },
  ],
  seo: [
    {
      q: "Is SEO worth it for a small business?",
      a: "It is if people already search for what you sell and you can wait a few months. If you need enquiries this month, ads or direct outreach will work sooner, with SEO building in the background.",
    },
    {
      q: "What is local SEO?",
      a: "Local SEO helps you show up when someone nearby searches for your service, on Google Maps and in normal results. The main parts are your Google Business Profile, reviews, consistent contact details and pages about your services and areas.",
      link: { href: "/guides/local-seo-checklist", label: "Local SEO checklist" },
    },
    {
      q: "How can I improve my SEO myself?",
      a: "Complete your Google Business Profile, ask every happy customer for a review, give each service its own page, link your related pages to each other, and use Search Console to see what people already find you for.",
      link: { href: "/website-checker", label: "Check your website for free" },
    },
  ],
  "web-apps-and-saas": [
    {
      q: "How much does web app development cost?",
      a: "Our web and booking apps start from $7,000 at a fixed price. The number of user types, payments, connections to other systems and how much of the design is custom make the biggest difference.",
    },
    {
      q: "What is the difference between a website and a web app?",
      a: "A website mostly shows information. A web app lets people log in and do something, such as book, pay, upload files or manage their account.",
    },
  ],
  "app-development": [
    {
      q: "How much does mobile app development cost?",
      a: "It depends on the number of screens, whether you need logins, payments or a server behind it, and whether it goes to one store or both. We give a fixed price after a free call and a written scope.",
      link: { href: "/guides/mobile-app-development-cost", label: "What drives mobile app cost" },
    },
    {
      q: "How do I choose a mobile app development company?",
      a: "Ask to try apps they have built, who will own the code and store accounts, how changes are priced, and who fixes problems after launch. Get the scope and the price in writing.",
      link: { href: "/guides/outsourcing-software-development", label: "How to outsource development safely" },
    },
  ],
};

/** Better titles and extra answers for guides, written after they were first published. */
export const guideUpdates: Record<string, { updated: string; title?: string; description?: string; faqs?: AccordionItem[] }> = {
  "ai-receptionist-small-business": {
    updated: "2026-12-26",
    title: "AI Receptionist for Small Business: Cost and How It Works",
    description:
      "How an AI receptionist works, what it costs to set up and run, whether it is worth it for a small business, and which calls should still go to a person.",
    faqs: [
      {
        q: "Is an AI receptionist worth it?",
        a: "Count your missed calls for two weeks and estimate how many were new customers. If the value of those jobs is clearly higher than the setup and monthly cost, it is worth testing. If you rarely miss a call, it is not.",
        link: { href: "/services/voice-and-calls", label: "AI receptionist setup" },
      },
      {
        q: "How do I set up an AI receptionist?",
        a: "Write a one-page fact sheet, connect your real calendar, decide which calls go to a person, record an honest greeting, then test with friends before forwarding only your after-hours calls to it.",
      },
    ],
  },
  "missed-call-text-back-and-online-booking": {
    updated: "2026-12-26",
    title: "Missed Call Text Back: How It Works and How to Set It Up",
    faqs: [
      {
        q: "How do I set up missed call text back?",
        a: "Pick a phone system that can trigger an action on a missed call, register your number for business texting, write one short message with a booking link and opt-out wording, set quiet hours, then test it from another phone.",
        link: { href: "/services/voice-and-calls", label: "Have it set up for you" },
      },
      {
        q: "How much does missed call text back cost?",
        a: "You pay your phone or texting provider for the number and each message, plus the setup. A single automation from Moonlab starts from $349 one-time. Provider prices change, so check their current page.",
      },
    ],
  },
  "business-automation-cost": {
    updated: "2026-12-26",
    title: "How Much Does Business Automation Cost? Prices Explained",
    faqs: [
      {
        q: "How much do AI automation agencies charge?",
        a: "Prices vary widely, and most agencies quote per project, per month or per hour. Ours are public: from $349 for a single automation, larger workflows usually $900 to $3,500, monthly plans at $199 and $399, and $35 an hour for open-ended work.",
        link: { href: "/pricing", label: "Moonlab pricing" },
      },
    ],
  },
  "crm-automation-small-business": {
    updated: "2026-12-26",
    title: "What Is CRM Automation? 10 Workflows for Small Business",
  },
  "small-business-website-cost": {
    updated: "2026-12-26",
    title: "How Much Does a Small Business Website Cost in 2027?",
    faqs: [
      {
        q: "How much does a small business website cost per month?",
        a: "After launch you pay for the domain, hosting, any paid plugins or booking tools, and care if someone maintains it for you. Ask for these as a monthly list next to the build price, because they continue every month.",
        link: { href: "/services/web-development", label: "Small business website development" },
      },
    ],
  },
  "website-redesign-checklist": {
    updated: "2026-12-26",
    title: "How to Redesign a Website Without Losing SEO: Checklist",
    faqs: [
      {
        q: "How often should a website be redesigned?",
        a: "There is no fixed number of years. Redesign when it is slow, hard to use on a phone, hard for you to edit, or no longer describes what you sell. If only the content is old, update the content instead.",
        link: { href: "/website-checker", label: "Check your current website" },
      },
    ],
  },
  "invoice-automation-small-business": {
    updated: "2026-12-26",
    title: "What Is Invoice Automation? A Small Business Guide",
  },
  "speed-to-lead": {
    updated: "2026-12-26",
    title: "Speed to Lead: How Fast to Respond and How to Automate It",
    faqs: [
      {
        q: "How can I respond to leads faster?",
        a: "Send every enquiry to one place, trigger an instant reply that says when a person will answer, alert one named person on their phone, and add a booking link so the lead can move forward without waiting. Then check the longest wait each week.",
        link: { href: "/services/sales-and-leads", label: "Lead follow-up automation" },
      },
      {
        q: "What is speed to lead software?",
        a: "It is any tool that notices a new enquiry and starts the reply straight away, by email, text or a call to your team. Many CRMs include this, so check the one you already pay for before you buy another.",
      },
    ],
  },
  "mobile-app-development-cost": {
    updated: "2026-12-26",
    title: "Mobile App Development Pricing: What an App Really Costs",
    faqs: [
      {
        q: "Is cross-platform app development cheaper?",
        a: "Usually, when you need both iPhone and Android. One Flutter or React Native codebase replaces two separate builds, though testing on both platforms still takes time. If you only need one platform, the saving mostly disappears.",
        link: { href: "/services/app-development", label: "Mobile app development" },
      },
      {
        q: "How is mobile app development priced?",
        a: "Either a fixed price for an agreed list of features, or an hourly rate for open-ended work. Fixed price needs a clear scope. Ask any developer to list what is included, what is not, and what you will pay each month after launch.",
      },
    ],
  },
  "ai-chatbot-for-website": {
    updated: "2026-12-26",
    title: "How to Add an AI Chatbot to Your Website: Full Guide",
  },
};

// Guides about planning for 2027, published before the year starts.
import type { Guide } from "./guides";

export const guides2027: Guide[] = [
  {
    slug: "web-design-trends-2027",
    title: "Web Design Trends 2027: What Small Businesses Should Pay For",
    description:
      "Web design trends for 2027 sorted for small businesses: which ones bring in customers, which are decoration, and the order to spend your budget in.",
    published: "2026-12-27",
    readMinutes: 6,
    keywords: [
      "web design trends 2027",
      "website trends 2027",
      "small business website 2027",
      "modern website design",
      "website redesign 2027",
    ],
    intro: [
      "The web design trends worth paying for in 2027 are the quiet ones: a fast site, pages that answer questions in the first line, and a site everyone can use. For most small businesses, 3D scenes and heavy animation come a long way after those.",
      "Trend lists are usually written for designers. This one is for the owner paying the bill. It is our opinion, based on building sites for a living, and we say where a trend is not worth your money, including some we enjoy making.",
    ],
    sections: [
      {
        heading: "The 2027 trends at a glance",
        paragraphs: ["Sorted by what they are likely to do for a small business."],
        table: {
          head: ["Trend", "Worth paying for?", "Why"],
          rows: [
            ["Fast, light pages", "Yes, first", "Visitors on phones leave slow pages, and speed is part of Google's page experience"],
            ["Answer-first content", "Yes", "People ask full questions in Google and AI tools"],
            ["Accessible design", "Yes", "More people can buy from you, and it is a legal duty for some"],
            ["Real photos of real work", "Yes, cheap", "Generated pictures look alike, your own do not"],
            ["Booking and prices on the page", "Yes", "A ready customer can act at 10 pm"],
            ["AI chat on the site", "Sometimes", "Only with good information behind it"],
            ["Small, useful animation", "A little", "Good for showing a change, bad when it slows reading"],
            ["3D scenes and scroll stories", "Rarely", "Costly to build and heavy on phones"],
          ],
        },
      },
      {
        heading: "Fast pages beat fancy pages",
        paragraphs: [
          "Google's Core Web Vitals give you clear targets: the main content shows within 2.5 seconds, the page reacts to a tap within 200 milliseconds, and the layout does not jump around. The usual causes of a slow website are large images, sliders, autoplay video and too many tracking scripts.",
          "Ask any designer for the phone result, not the desktop one. You can test a page yourself with /website-checker, and the fixes are explained in /guides/website-speed-core-web-vitals",
        ],
      },
      {
        heading: "Pages that answer the question first",
        paragraphs: [
          "More people now type or speak a whole question, and Google often shows an AI summary above the results. Nobody can promise you a place in those summaries. What you can do is make your page easy to quote: one topic per page, the answer in the first two lines, then the detail.",
          "For a small business that means plain headings such as \"How much does a boiler service cost?\", your service area in words and not only on a map, and prices or at least a range. Customers want the same things, so the work is not wasted if search changes again.",
        ],
      },
      {
        heading: "Accessibility is part of the design",
        paragraphs: [
          "Accessible design means people can use the site with poor eyesight, without a mouse, or in bright sunlight. Readable contrast, visible focus outlines, proper labels on form fields and buttons that say what they do cover a lot of it.",
          "There is a legal side too. The European Accessibility Act has applied to many consumer services in the EU, including online shops, since 28 June 2025. Very small service companies can be exempt, and other countries have their own rules, so check your own case with someone qualified. Our guide has a starting checklist: /guides/website-accessibility-small-business",
        ],
      },
      {
        heading: "Real photos and a clear voice",
        paragraphs: [
          "Generated images and text have made many websites look and sound the same. That makes real things more useful: your team, your van, a finished job, the name of the person who answers the phone.",
          "A phone camera in daylight is enough. Ten honest photos do more than a stock library, and they cost nothing.",
        ],
      },
      {
        heading: "AI chat: useful only with facts behind it",
        paragraphs: [
          "A website chatbot can answer simple questions after hours and pass the rest to you. It fails when nobody has written down the opening hours, prices and policies it should use, because it then guesses.",
          "Write a one-page fact sheet first. If you cannot fill the page, fix that before buying a chatbot. Setup steps are in /guides/ai-chatbot-for-website",
        ],
      },
      {
        heading: "What we would skip",
        paragraphs: ["None of these are bad design. They are just rarely the best use of a small budget."],
        bullets: [
          "3D scenes that do not explain what you sell.",
          "Long scroll animations before the visitor sees a price or a phone number.",
          "Autoplay video with sound.",
          "A full redesign when only the text and photos are old.",
          "A dark mode switch on a five-page site.",
        ],
      },
      {
        heading: "Where to spend first in 2027",
        paragraphs: [
          "Work down this list and stop when the money runs out. Each step is useful without the next one.",
        ],
        bullets: [
          "Fix the text: what you do, where, for whom, and what it costs.",
          "Fix the phone version: speed, readable text, one clear button.",
          "Add a way to act now: booking, a quote form or tap to call.",
          "Add proof: real photos, real reviews with links to where they were written.",
          "Then refresh the look: type, color and spacing.",
          "Only then consider animation, chat or custom features.",
        ],
      },
      {
        heading: "Do you need a redesign or a repair?",
        paragraphs: [
          "Open your site on a phone, on mobile data, and hand it to someone who does not know your business. Ask what you sell and what it costs. If they answer in ten seconds, repair the small things. If they cannot, start with the content, then decide on the design.",
          "If you do rebuild, protect the pages Google already sends people to. The steps are in /guides/website-redesign-checklist, and what drives the price is in /guides/small-business-website-cost.",
          "We build websites at a fixed price, in your own accounts. If you want a second opinion on what to fix first, book the free 30-minute audit at /contact.",
        ],
      },
    ],
    faqs: [
      { q: "What are the biggest web design trends for 2027?", a: "For small businesses: faster and lighter pages, content that answers a question in the first line, accessible design, real photography and booking directly on the page. More decorative trends include 3D scenes and scroll animation." },
      { q: "Do I need to redesign my website in 2027?", a: "Not because of the year. Redesign if the site is slow, hard to use on a phone, hard to edit or no longer describes what you sell. If only the content is old, update the content." },
      { q: "Will AI replace web designers?", a: "AI tools can produce a basic site quickly. Someone still has to decide what the page should say, check that it is true, connect booking and payments, and keep it working." },
      { q: "How much should a small business spend on a website in 2027?", a: "It depends on the number of page types, who writes the content and whether you need booking or payments. Write the scope on one page and get two or three quotes for the same scope.", link: { href: "/guides/small-business-website-cost", label: "What drives website cost" } },
    ],
    services: ["web-development", "ui-ux-design", "seo"],
    category: "Websites & SEO",
  },
];

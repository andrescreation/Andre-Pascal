import { z } from "zod";
import { ProjectSchema, type Project } from "./schema";

const rawProjects: Project[] = [
  {
    slug: "dripnex",
    title: "Dripnex",
    category: ["Web", "Product UI"],
    year: "2026",
    role: "UI/UX & Frontend Developer",
    tools: ["Next.js", "TypeScript", "Tailwind CSS", "Shopify"],
    liveUrl: "https://headless-shopify-starter-three-orpin.vercel.app/",
    summary: "High-speed headless Shopify storefront built for modern retail brands.",
    overview:
      "A modern, high-speed online store built for ambitious retail brands that want their products to look great and sell fast. Designed with smooth page transitions, clean product layouts, and an effortless shopping experience, it turns casual visitors into paying customers on both mobile phones and desktop screens.",
    challenge:
      "Many online stores feel slow, clunky, and untrustworthy. Shoppers often run into laggy product pages, confusing checkout steps, broken product descriptions, or pricing glitches that make them abandon their carts before buying. The store needed a fresh, reliable, and lightning-fast design that keeps customers engaged from the first click to checkout.",
    approach:
      'I redesigned the storefront experience to feel instant and smooth. Product pages load immediately without waiting, product descriptions and images display cleanly on every screen size, and the shopping cart calculates totals with 100% accuracy every time. I also added smooth visual animations that guide the shopper\'s eye naturally toward the "Add to Cart" button and locked down behind-the-scenes security.',
    outcome:
      "The store now loads in a fraction of a second and delivers a smooth, frustration-free shopping experience on both phones and computers. With a polished interface, instant page transitions, and zero checkout glitches, the brand looks more trustworthy and captures more sales.",
    cover: "/images/projects/dripnex/cover",
    gallery: ["/images/projects/dripnex/detail"],
    marqueeRow: 1,
    order: 1,
    draft: false,
  },
  {
    slug: "finova",
    title: "Finova",
    category: ["Product UI", "Web"],
    year: "2026",
    role: "UI/UX & Frontend Developer",
    tools: ["Next.js", "TypeScript", "Tailwind CSS"],
    liveUrl: "https://finova-dark-ui-template-for-apps.vercel.app/",
    summary: "Dark-themed digital banking and finance web app with live activity charts.",
    overview:
      "Finova is a sleek, dark-themed digital banking and finance web app designed to make managing money feel effortless and modern. It features live activity charts, clear card tier comparisons, and an intuitive dashboard that immediately builds trust with users.",
    challenge:
      "Financial apps often overwhelm users with cluttered screens, slow-loading charts, and awkward mobile layouts. When a banking interface feels sluggish or hard to read on a phone, users lose confidence in the product and leave before signing up.",
    approach:
      "I transformed the interface into a crisp, high-contrast dark experience where every balance, chart, and card option is easy to scan at a glance. I optimized the interactive charts so they load and animate smoothly without lag, cleaned up the layout so it adapts cleanly to any phone or computer screen, and streamlined the visual flow toward signing up.",
    outcome:
      "The app opens in under a third of a second and feels sharp, responsive, and dependable across every device. By replacing visual clutter and lag with a polished, modern banking interface, Finova gives potential customers immediate confidence in the brand and drives higher sign-up conversions.",
    cover: "/images/projects/finova/cover",
    gallery: ["/images/projects/finova/detail"],
    marqueeRow: 1,
    order: 2,
    draft: false,
  },
  {
    slug: "dashboard",
    title: "Dashboard",
    category: ["Product UI", "Web"],
    year: "2026",
    role: "UI/UX & Frontend Developer",
    tools: ["Next.js", "TypeScript", "Tailwind CSS"],
    liveUrl: "https://financial-dashboard-five-beige.vercel.app/",
    summary: "All-in-one personal finance and wealth tracking dashboard with theme modes.",
    overview:
      "A clean, all-in-one personal finance and wealth tracking dashboard that brings checking, savings, investments, and credit accounts together on a single screen. Designed with both dark and light viewing modes, it helps users see their total net worth, daily spending, and savings goals at a glance.",
    challenge:
      "Many finance dashboards look like complicated spreadsheets that are frustrating to use and slow to update. Broken icons, jarring screen shifts, and confusing menus make it hard for everyday users to understand where their money is going or how close they are to hitting their financial goals.",
    approach:
      "I refined the dashboard around clarity, speed, and ease of use. I organized account balances, recent transactions, and savings milestones into clean, easy-to-read cards with smooth visual charts. I removed slow external elements so the entire interface loads instantly, added a smooth dark-to-light theme toggle, and built direct customer support touchpoints.",
    outcome:
      "Users get an instant, distraction-free view of their finances that loads immediately and works smoothly on both mobile and desktop screens. The cleaner layout and faster performance make daily money management enjoyable, keeping users engaged and coming back regularly.",
    cover: "/images/projects/dashboard/cover",
    gallery: ["/images/projects/dashboard/detail"],
    marqueeRow: 1,
    order: 3,
    draft: false,
  },
  {
    slug: "evasion",
    title: "Evasion",
    category: ["Web", "Brand"],
    year: "2026",
    role: "UI/UX & Frontend Developer",
    tools: ["Next.js", "TypeScript", "Tailwind CSS", "GSAP"],
    liveUrl: "https://evasion-e-commerce-template-six.vercel.app/",
    summary: "Editorial online storefront for a luxury outdoor and expedition gear brand.",
    overview:
      "EVASION is a premium online store crafted for a luxury outdoor and expedition gear brand. It pairs bold, cinematic product photography with smooth scrolling stories and interactive lookbooks to showcase high-end alpine and forest equipment.",
    challenge:
      "Showcase-heavy online stores that use large photos and animations often stutter, freeze, or feel heavy when shoppers scroll, especially on mobile phones. When a luxury brand's website lags or shifts around while loading, it cheapens the product and causes high-paying buyers to lose interest.",
    approach:
      "I rebuilt the scrolling and product browsing experience so every image reveal, lookbook slider, and page transition glides at 60 frames per second. I arranged the product stories into an engaging, editorial grid that highlights the craftsmanship of the gear without slowing down the page, and ensured every button and gallery works effortlessly on phones and desktops.",
    outcome:
      "The storefront opens in roughly a quarter of a second and scrolls like a high-end digital magazine with zero lag or visual stutter. The elevated presentation matches the premium price tag of the gear, keeping shoppers immersed longer and driving stronger purchase intent.",
    cover: "/images/projects/evasion/cover",
    gallery: ["/images/projects/evasion/detail"],
    marqueeRow: 1,
    order: 4,
    draft: false,
  },
  {
    slug: "maison",
    title: "MAISON",
    category: ["Web", "Brand"],
    year: "2026",
    role: "UI/UX & Frontend Developer",
    tools: ["Next.js", "TypeScript", "Tailwind CSS"],
    liveUrl: "https://elegance-luxury-e-commerce-template-opal.vercel.app/",
    summary: "Digital flagship store for a luxury fashion and lifestyle brand.",
    overview:
      "Maison Elegance is an upscale digital flagship store for a luxury fashion and lifestyle brand. It combines magazine-style visual storytelling with effortless product browsing and a personal shopping bag experience.",
    challenge:
      "Many fashion websites look like static catalogs where clicking through collections feels slow and uninspiring. Without instant filtering, smooth mobile navigation, and an intuitive shopping bag, interested shoppers get frustrated and leave before completing an order.",
    approach:
      "I upgraded the store from a static lookbook into an interactive, responsive shopping experience. I added instant collection filters so shoppers can sort styles without page reloads, built a slide-out Shopping Bag concierge drawer for quick order reviews, and polished the typography, imagery, and contact touchpoints.",
    outcome:
      "Shoppers can now browse collections, filter products, and manage their shopping bag instantaneously with zero page jumps or delays. The smoother, more refined buying experience keeps customers engaged on both mobile and desktop and helps turn window shoppers into buyers.",
    cover: "/images/projects/maison/cover",
    gallery: ["/images/projects/maison/detail"],
    marqueeRow: 1,
    order: 5,
    draft: false,
  },
  {
    slug: "momo-x",
    title: "Momo X",
    category: ["Web", "Product UI"],
    year: "2026",
    role: "UI/UX & Frontend Developer",
    tools: ["Next.js", "TypeScript", "Tailwind CSS", "GSAP"],
    liveUrl: "https://apple-style-scroll-animation-3-d-pr.vercel.app/",
    summary: "Interactive 3D scroll product launch page for Momo X flagship headphones.",
    overview:
      "An Apple-style interactive product launch page for the Momo X flagship headphones. As visitors scroll down the page, the headphones smoothly separate in 3D right before their eyes, revealing the internal audio engineering alongside clear, bite-sized feature highlights.",
    challenge:
      "Interactive 3D product pages usually take forever to load, drain phone batteries, and stutter heavily while scrolling. The challenge was to deliver a cinema-quality 3D product reveal that loads fast, never jumps around on screen, and leads visitors directly to the pre-order button.",
    approach:
      "I engineered a lightweight, fast-loading 3D scroll animation that plays smoothly on everything from everyday smartphones to high-resolution desktop monitors. As the product opens up on screen, clean story cards fade in to explain the sound quality and titanium build. I also added an easy-to-use pre-order popup where customers can pick Raw Titanium or Obsidian Black.",
    outcome:
      "Visitors get an Apple-level product presentation that loads instantly and scrolls at 60 frames per second without lag. The engaging visual reveal builds immediate excitement for the headphones and funnels shoppers straight into completing their pre-order reservation.",
    cover: "/images/projects/momo-x/cover",
    gallery: ["/images/projects/momo-x/detail"],
    marqueeRow: 2,
    order: 6,
    draft: false,
  },
  {
    slug: "portfolio",
    title: "Portfolio",
    category: ["Web", "Brand"],
    year: "2026",
    role: "UI/UX & Frontend Developer",
    tools: ["Next.js", "TypeScript", "Tailwind CSS"],
    liveUrl: "https://ai-product-portfolio-opal.vercel.app/",
    summary: "High-converting personal brand website for an AI Product Designer.",
    overview:
      "A high-converting personal brand website built for an AI Product Designer to turn visiting founders and hiring managers into booked clients. It combines clear storytelling, interactive project showcases, and effortless contact buttons into one memorable experience.",
    challenge:
      "The previous portfolio looked plain and static, listing skills like a basic resume without actually showing the quality of the work. Because it looked generic in a competitive market, potential clients were leaving the site before ever reaching out to book a call.",
    approach:
      "I redesigned the entire visitor experience around visual proof and client trust. I created an eye-catching opening screen, interactive project displays that stay smoothly in view as you scroll, real client testimonials, and clear, friction-free buttons to start a conversation. Every page was tuned to load instantly on any device.",
    outcome:
      "What used to be a quiet digital resume is now an active client-booking storefront that loads in under a second. Visitors move naturally from exploring past work to booking a project call in a single scroll, helping win higher-value contracts.",
    cover: "/images/projects/portfolio/cover",
    gallery: ["/images/projects/portfolio/detail"],
    marqueeRow: 2,
    order: 7,
    draft: false,
  },
  {
    slug: "supadex",
    title: "SupaDex",
    category: ["Product UI", "Web"],
    year: "2026",
    role: "UI/UX & Frontend Developer",
    tools: ["React", "TypeScript", "Tailwind CSS"],
    liveUrl: "https://supadex.onrender.com/",
    summary: "All-in-one decentralized exchange unifying three trading styles.",
    overview:
      "SupaDAO DEX is an all-in-one digital currency exchange that lets users trade everyday crypto pairs, stablecoins, and precision price ranges in one unified place without jumping between different websites or overpaying on transaction fees.",
    challenge:
      "On most crypto exchanges, different types of trades are split across separate, disconnected platforms. Traders get stuck with worse prices because funds are scattered across different websites, and they lose money paying extra network fees every time they move their tokens from one platform to another.",
    approach:
      "I brought three of the most popular trading styles together under one roof and one shared vault. Whether a user wants to swap stablecoins with zero price drop or trade active market pairs at the best available rate, the platform automatically routes their trade through one streamlined system.",
    outcome:
      "Traders get better prices, deeper market liquidity, and a much simpler trading experience all in one interface, while saving up to 22% on transaction fees on every multi-step swap.",
    cover: "/images/projects/supadex/cover",
    gallery: ["/images/projects/supadex/detail"],
    marqueeRow: 2,
    order: 8,
    draft: false,
  },
  {
    slug: "hously",
    title: "Hously",
    category: ["Web", "Brand"],
    year: "2026",
    role: "UI/UX & Frontend Developer",
    tools: ["Next.js", "TypeScript", "Tailwind CSS"],
    liveUrl: "https://hously-modern-architecture-studio-eight.vercel.app/",
    summary: "Digital showcase for a modern architecture studio with 3D scroll depth.",
    overview:
      "Hously is a sleek digital showcase crafted for a modern architecture studio to present luxury homes, commercial spaces, and hospitality projects. It pairs clean, magazine-style typography with immersive 3D scrolling depth to highlight the beauty and scale of every building.",
    challenge:
      "Many architecture websites feel rigid, slow to load large project photos, or have broken inquiry buttons that make it frustrating for high-end property developers and homeowners to reach out. When a studio's website feels dated or clunky on a phone, it fails to match the sophistication of the spaces they design.",
    approach:
      "I transformed the showcase into a smooth, gallery-like experience where architectural photography and project stories take center stage. I fine-tuned the 3D scroll transitions so project reveals glide effortlessly at 60 frames per second across mobile phones and desktop monitors, and connected every inquiry button directly to the founder.",
    outcome:
      "The studio now has an instant-loading, high-end digital presence that feels as refined as its physical architecture. Visitors can explore luxury project galleries with zero lag or visual stutter and move smoothly from admiring a space to booking an architectural consultation.",
    cover: "/images/projects/hously/cover",
    gallery: ["/images/projects/hously/detail"],
    marqueeRow: 2,
    order: 9,
    draft: false,
  },
  {
    slug: "infiner",
    title: "Infiner",
    category: ["Product UI", "Web"],
    year: "2026",
    role: "UI/UX & Frontend Developer",
    tools: ["Next.js", "TypeScript", "Tailwind CSS"],
    liveUrl: "https://infiner-wheat.vercel.app/",
    summary: "All-in-one AI platform to compare, test, and launch 50+ AI models.",
    overview:
      "Infiner is an all-in-one AI platform that lets businesses and product teams compare, test, and launch over 50 leading AI models in one place. It features an interactive 3D global network display, clear side-by-side speed and price comparisons, and a live playground where visitors can test AI responses right on the screen.",
    challenge:
      "Choosing the right AI model is usually confusing and time-consuming because pricing, speed, and quality details are scattered across dozens of different provider websites. Visitors needed a single, easy-to-use website where they could visually compare options and test them live without dealing with slow pages or cluttered tables.",
    approach:
      "I designed a fast, modern 14-page web experience that makes comparing and testing AI models effortless. I built a searchable comparison hub that clearly breaks down speed and cost across 50+ models, created a live interactive Playground so users can try prompts before signing up, and polished the 3D globe visuals and page transitions.",
    outcome:
      "All 22 pages across the platform load almost instantaneously with zero lag or visual glitches on mobile and desktop. By letting visitors test AI models hands-on and see clear pricing upfront, the site builds immediate product confidence and turns curious visitors into active customers.",
    cover: "/images/projects/infiner/cover",
    gallery: ["/images/projects/infiner/detail"],
    marqueeRow: 2,
    order: 10,
    draft: false,
  },
];

export const projects = z.array(ProjectSchema).parse(rawProjects);

export const publishedProjects = projects.filter((p) => !p.draft).sort((a, b) => a.order - b.order);

export const caseStudyLabels = {
  meta: {
    role: "Role",
    year: "Year",
    tools: "Tools",
    liveSite: "Live site",
  },
  sections: {
    overview: "Overview",
    challenge: "The challenge",
    approach: "What I did",
    outcome: "The result",
  },
  liveLinkLabel: "Visit live site",
  nextBlockLabel: "Next project",
  backLink: "All projects",
};

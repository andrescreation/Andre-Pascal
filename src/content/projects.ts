import { z } from "zod";
import { ProjectSchema, type Project } from "./schema";

const rawProjects: Project[] = [
  {
    slug: "brackwaters",
    title: "Brackwater Civil Group",
    category: ["Web", "Product UI"],
    year: "2026",
    role: "Brand & Web Designer, Full-Stack Builder",
    tools: ["Next.js", "TypeScript", "Tailwind CSS", "GSAP", "Vercel"],
    liveUrl: "https://brackwaters.vercel.app",
    summary: "Heavy civil construction website with markets, capabilities, careers and bid portal.",
    overview:
      "Brackwater Civil Group is a self-performing heavy civil contractor working for departments of transportation, utilities and coastal towns across Georgia, South Carolina and North Carolina. This project is the complete company website: presenting markets, delivered projects, self-performed capabilities, safety record, service areas, careers, prequalification and the bid portal.",
    challenge:
      "Public owners, utilities and general contractors look for proof: delivered projects, safety numbers, bonding and prequalification readiness, and a clear route to bid or partner. Brackwater needed a site with the polish of a modern product company and the depth of a serious contractor across sixty-plus pages.",
    approach:
      "I designed and built a proof-first system opening with a full-screen hero video and a lime proof card (58 bridges, 68 pump stations, 0.71 EMR). I built mega dropdown navigation, site search, an Ask us chat drawer, interactive fit checker, project filters, topographic contour decorations and scroll-driven section reveals.",
    outcome:
      "A complete, live construction website deployed on Vercel where owners, subcontractors and job seekers can reach prequalification, the bid portal, careers or contact in seconds across sixty-plus pages.",
    cover: "/images/projects/brackwaters/cover",
    gallery: ["/images/projects/brackwaters/detail"],
    marqueeRow: 1,
    order: 0,
    draft: false,
  },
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
    category: ["Web", "Product UI"],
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
    category: ["Web", "Product UI"],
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
    category: ["Web", "Product UI"],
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
    category: ["Web", "Product UI"],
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
  {
    slug: "mora",
    title: "MORA",
    category: ["Brand"],
    year: "2026",
    role: "Brand & Visual Designer",
    tools: ["Canva", "Adobe Illustrator", "Photoshop"],
    liveUrl: "https://canva.link/o7zicisiug6y69r",
    summary: "Brand identity design for a running and sports accessories brand.",
    overview:
      "MORA is a running and sports accessories brand. The project built a bold, energetic identity that carries across product, packaging and social content.",
    challenge:
      "The brand needed to look fast and confident in a crowded sports market, with visuals that work on small product surfaces and on social feeds at the same time.",
    approach:
      "Designed the logo and visual identity system, colour and typography direction, product and packaging visuals, and a set of social media designs built around runners, tennis and training gear.",
    outcome:
      "A consistent identity system the brand can apply across products and campaigns, with ready to post social assets in one clear visual language.",
    cover: "/images/projects/mora/cover",
    gallery: ["/images/projects/mora/cover"],
    marqueeRow: 1,
    order: 11,
    draft: false,
  },
  {
    slug: "agro-allied-app",
    title: "Agro-allied App",
    category: ["Product UI"],
    year: "2026",
    role: "Product & UI/UX Designer",
    tools: ["Figma", "Canva"],
    liveUrl: "https://canva.link/yzim1hotuagi8r1",
    summary: "Mobile app design for farm data, produce shopping and agri services.",
    overview:
      "This mobile UI and UX design is for an agro-allied app in green, yellow and white. Screens cover home, search, discounts, climate, top selling produce, agri services, onboarding, farm data and add to cart for grains like wheat.",
    challenge:
      "Farmers and buyers need farm data and shopping in one place, simple enough to use quickly in the field and in the market.",
    approach:
      "Designed the mobile screens and flow, from onboarding and farm data visualisation to produce browsing and cart.",
    outcome:
      "A clear mobile experience that brings farm insight and produce commerce together in one app.",
    cover: "/images/projects/agro-allied-app/cover",
    gallery: ["/images/projects/agro-allied-app/cover"],
    marqueeRow: 2,
    order: 12,
    draft: false,
  },
  {
    slug: "usbond",
    title: "UsBond",
    category: ["Brand"],
    year: "2026",
    role: "Brand & Logo Designer",
    tools: ["Canva", "Adobe Illustrator"],
    liveUrl: "https://canva.link/i8k16y3xdshipbl",
    summary:
      "Logo and identity design for UsBond, a London brand built for those who dream without borders.",
    overview:
      'UsBond is a London based brand with the line "For Those Who Dream Without Borders" and an established 1988 mark. The project gave it a clean wordmark identity in off white, red, black and yellow.',
    challenge:
      "The identity had to feel established and premium while staying simple enough to work as a single strong wordmark.",
    approach:
      "Designed the usbond wordmark with its red opening letters and yellow full stop, plus the supporting identity presentation across seven pages.",
    outcome:
      "A confident, minimal identity that reads clearly at any size and carries the brand story in one line.",
    cover: "/images/projects/usbond/cover",
    gallery: ["/images/projects/usbond/cover"],
    marqueeRow: 1,
    order: 13,
    draft: false,
  },
  {
    slug: "trenztech-social",
    title: "TrenzTech Social Media",
    category: ["Brand"],
    year: "2026",
    role: "Brand & Social Designer",
    tools: ["Canva", "Adobe Photoshop"],
    liveUrl: "https://canva.link/dnn357u44bcxrju",
    summary: "Social media design package for TrenzTech, a technology brand.",
    overview:
      "TrenzTech is a technology brand covering digital transformation, web and mobile app development. The project delivered its social media design package in dark purple, black, white and pink.",
    challenge:
      "Tech services are hard to show in a feed. Each post had to make an abstract service feel concrete and worth stopping for.",
    approach:
      "Designed eighteen pages of social media flyers covering services, offers and brand messages in one consistent visual system.",
    outcome:
      "A ready to post social package that presents TrenzTech services clearly and consistently.",
    cover: "/images/projects/trenztech-social/cover",
    gallery: ["/images/projects/trenztech-social/cover"],
    marqueeRow: 2,
    order: 14,
    draft: false,
  },
  {
    slug: "restaurant-app",
    title: "FreshGo Restaurant App",
    category: ["Product UI"],
    year: "2026",
    role: "Product & UI/UX Designer",
    tools: ["Figma", "Canva"],
    liveUrl: "https://canva.link/43ru66268k41653",
    summary: "Restaurant app design for fresh, quality local food.",
    overview:
      "FreshGo is a restaurant app concept in green and white, presented across nine pages. Onboarding promises fresh and quality local food, brought to your doorstep with ease and speed.",
    challenge:
      "Food apps win or lose on appetite and trust in the first screens, before a user ever sees a menu.",
    approach:
      "Designed the mobile onboarding and app presentation, with full screen food photography, clear headlines and simple next step actions.",
    outcome: "A fresh, appetising mobile experience that makes local food feel quality and close.",
    cover: "/images/projects/restaurant-app/cover",
    gallery: ["/images/projects/restaurant-app/cover"],
    marqueeRow: 1,
    order: 15,
    draft: false,
  },
  {
    slug: "social-chaos-podcast",
    title: "Social Chaos Podcast",
    category: ["Brand"],
    year: "2026",
    role: "Brand & Visual Designer",
    tools: ["Canva", "Adobe Illustrator"],
    liveUrl: "https://canva.link/b2v4j7h3cpaprh1",
    summary: "Podcast branding with a stacked wordmark in pink, orange and pale yellow.",
    overview:
      "Social Chaos is a podcast brand. The project built a loud, playful identity around a stacked wordmark that works on cover art and social posts.",
    challenge:
      "Podcast artwork competes in small squares on streaming apps, so the name had to stay readable and recognisable at thumbnail size.",
    approach:
      "Designed the stacked Social Chaos wordmark, colour palette of pale yellow, pink and orange, and the supporting brand presentation across fourteen pages.",
    outcome: "A bold podcast identity that holds together from cover art to social promotion.",
    cover: "/images/projects/social-chaos-podcast/cover",
    gallery: ["/images/projects/social-chaos-podcast/cover"],
    marqueeRow: 2,
    order: 16,
    draft: false,
  },
  {
    slug: "mettawork",
    title: "Mettawork",
    category: ["Brand"],
    year: "2026",
    role: "Brand & Visual Designer",
    tools: ["Canva", "Adobe Illustrator"],
    liveUrl: "https://canva.link/scz2zhzw8jno0vk",
    summary: "Blue and cream identity system across apparel, tags, phone and tote.",
    overview:
      "Mettawork is a brand identity presented as a full application grid: watch, shirt, tags, phone, tote bag and pattern, in blue, cream and white across ten pages.",
    challenge:
      "The identity had to hold together on everything from a small tag to a shirt, without losing its mark.",
    approach:
      "Designed the Mettawork symbol and wordmark, pattern system and brand applications across apparel and digital touchpoints.",
    outcome: "A complete identity system that shows exactly how the brand lives in the real world.",
    cover: "/images/projects/mettawork/cover",
    gallery: ["/images/projects/mettawork/cover"],
    marqueeRow: 1,
    order: 17,
    draft: false,
  },
  {
    slug: "meme-casino",
    title: "Meme Casino",
    category: ["Brand"],
    year: "2026",
    role: "Brand & Social Designer",
    tools: ["Canva", "Adobe Photoshop"],
    liveUrl: "https://canva.link/i5kujnefo1oxriq",
    summary: "Casino social media design bundle in purple, pink and white.",
    overview:
      "Meme Casino is a casino social brand. The project is a sixteen page design bundle of posts including jackpot, trivia and big win creatives for Wild Meme Casino.",
    challenge:
      "Casino feeds move fast. Every post needed high energy and instant readability while staying inside one recognisable brand look.",
    approach:
      "Designed the social post bundle in purple, pink and white, with bold headlines, game imagery and a consistent layout system.",
    outcome:
      "A full set of scroll stopping casino posts the brand can publish as one campaign look.",
    cover: "/images/projects/meme-casino/cover",
    gallery: ["/images/projects/meme-casino/cover"],
    marqueeRow: 2,
    order: 18,
    draft: false,
  },
  {
    slug: "qstore",
    title: "Qstore",
    category: ["Product UI"],
    year: "2026",
    role: "Product & UI/UX Designer",
    tools: ["Figma", "Canva"],
    liveUrl: "https://canva.link/39cuz0g7sedu2kv",
    summary: "Store dashboard interface for income, customers and sales statistics.",
    overview:
      "Qstore is a store management dashboard in white, green and black. The six page presentation shows income, customer numbers, popular products, top clients and sales statistics.",
    challenge:
      "Store owners need the health of the business at a glance, without hunting through screens for the numbers that matter.",
    approach:
      "Designed the dashboard interface, navigation, stat cards, client list, messages panel and statistics charts.",
    outcome:
      "A clean dashboard that puts income, customers and product performance on one clear screen.",
    cover: "/images/projects/qstore/cover",
    gallery: ["/images/projects/qstore/cover"],
    marqueeRow: 1,
    order: 19,
    draft: false,
  },
  {
    slug: "hydro-plus",
    title: "Hydro Plus",
    category: ["Brand"],
    year: "2026",
    role: "Brand & Packaging Designer",
    tools: ["Canva", "Adobe Illustrator", "Photoshop"],
    liveUrl: "https://canva.link/h5r0t5qfz4ga54n",
    summary: "Brand identity and packaging design for a hydration drinks brand.",
    overview:
      "Hydro Plus is a hydration brand. The project created a fresh identity and packaging look that stands out on shelf and on screen.",
    challenge:
      "Drinks packaging competes at a glance. The design had to communicate freshness and energy instantly, while staying clean enough to read at small sizes.",
    approach:
      "Designed the brand identity, label and packaging visuals, colour system and supporting social flyer designs.",
    outcome:
      "A shelf ready identity with a clear, refreshing look that extends from bottle to social media without losing consistency.",
    cover: "/images/projects/hydro-plus/cover",
    gallery: ["/images/projects/hydro-plus/cover"],
    marqueeRow: 2,
    order: 20,
    draft: false,
  },
  {
    slug: "polycarp-brand-guide",
    title: "Polycarp Beauty Brand Guide",
    category: ["Brand"],
    year: "2026",
    role: "Brand & Visual Designer",
    tools: ["Canva", "Adobe Illustrator"],
    liveUrl: "https://canva.link/d9uiuacz84prdoe",
    summary: "Beauty brand guide with an elegant PB monogram in cream and brown.",
    overview:
      "Polycarp Beauty is a beauty brand. This six page brand guide sets out its identity: a serif PB monogram and wordmark in cream and brown. The brand name is spelled Polycarp.",
    challenge:
      "Beauty branding must feel elegant and premium while giving clear rules anyone can follow.",
    approach:
      "Designed the Polycarp Beauty monogram, wordmark, colour direction and the brand guide presentation.",
    outcome: "A refined identity with a guide that keeps every future design on brand.",
    cover: "/images/projects/polycarp-brand-guide/cover",
    gallery: ["/images/projects/polycarp-brand-guide/cover"],
    marqueeRow: 1,
    order: 21,
    draft: false,
  },
  {
    slug: "wallet-app",
    title: "Mobank Wallet App",
    category: ["Product UI"],
    year: "2026",
    role: "Product & UI/UX Designer",
    tools: ["Figma", "Canva"],
    liveUrl: "https://canva.link/3y5tq3bnv7f0wpx",
    summary: "Wallet app design for balance, cards, transfers and payments.",
    overview:
      "Mobank is a wallet app presented in purple and white across nine pages. Screens cover balance, card, transfer, payment, payout, top up, transactions and add card.",
    challenge:
      "Wallet apps carry people's money, so every screen must feel secure, calm and obvious to use.",
    approach:
      "Designed the mobile wallet screens and presentation, keeping balance and key actions front and centre.",
    outcome: "A clean wallet experience where everyday money actions are one tap away.",
    cover: "/images/projects/wallet-app/cover",
    gallery: ["/images/projects/wallet-app/cover"],
    marqueeRow: 2,
    order: 22,
    draft: false,
  },
  {
    slug: "logo-ideas",
    title: "Logo Ideas",
    category: ["Brand"],
    year: "2026",
    role: "Logo & Brand Designer",
    tools: ["Canva", "Adobe Illustrator"],
    liveUrl: "https://canva.link/5cbjfwk346bcz9f",
    summary: "A collection of logo marks designed across different brands and industries.",
    overview:
      "Logo Ideas is a collection of nineteen pages of logo marks, opening with the Urban Grind coffee shop logo in black and white.",
    challenge:
      "Each mark had to solve a different brand in one simple shape or wordmark, without repeating the same idea twice.",
    approach:
      "Designed a range of logo concepts across industries, exploring wordmarks, symbols and monograms in a clean black and white presentation.",
    outcome:
      "A portfolio collection that shows range in logo thinking, from coffee shop branding to bold typographic marks.",
    cover: "/images/projects/logo-ideas/cover",
    gallery: ["/images/projects/logo-ideas/cover"],
    marqueeRow: 1,
    order: 23,
    draft: false,
  },
  {
    slug: "smothy",
    title: "Smothy",
    category: ["Brand"],
    year: "2026",
    role: "Brand & Visual Designer",
    tools: ["Canva", "Adobe Illustrator"],
    liveUrl: "https://canva.link/or81jwqvefdrbk0",
    summary: "Finance brand identity built around smoothing financial transactions.",
    overview:
      'Smothy is a finance brand with the line "Smooth your financial transactions". The identity runs across eleven pages in blue, green, black and white, including phone mockups and balance messaging.',
    challenge:
      "Finance brands must feel trustworthy and effortless at the same time, on a phone screen first.",
    approach:
      "Designed the Smothy wordmark and symbol, colour system, brand grid, social visuals and phone presentation.",
    outcome:
      "A fresh fintech identity that looks simple to use and consistent across product and marketing.",
    cover: "/images/projects/smothy/cover",
    gallery: ["/images/projects/smothy/cover"],
    marqueeRow: 2,
    order: 24,
    draft: false,
  },
  {
    slug: "social-media-posters",
    title: "Social Media Posters",
    category: ["Brand"],
    year: "2026",
    role: "Brand & Graphic Designer",
    tools: ["Canva", "Adobe Photoshop"],
    liveUrl: "https://canva.link/vtewtkbh5rfl0pp",
    summary: "A twenty page collection of food and product social media posters.",
    overview:
      "Social Media Posters is a twenty page collection of poster designs for food delivery, milkshakes, pizza, organic fruit, fashion and home products, presented on a pale green collage.",
    challenge:
      "Every poster sells a different product, so each one needed its own appetite appeal while the collection still felt like one body of work.",
    approach:
      "Designed the poster set across food and product categories, with bold offers, product photography and clear call to action hierarchy.",
    outcome: "A versatile poster portfolio showing range across industries in one design package.",
    cover: "/images/projects/social-media-posters/cover",
    gallery: ["/images/projects/social-media-posters/cover"],
    marqueeRow: 1,
    order: 25,
    draft: false,
  },
  {
    slug: "quale",
    title: "Quale",
    category: ["Brand"],
    year: "2026",
    role: "Brand & Visual Designer",
    tools: ["Canva", "Adobe Illustrator"],
    liveUrl: "https://canva.link/k20ee66gq7ximby",
    summary: "Brand identity design with a clean, premium visual system.",
    overview:
      "Quale needed a refined brand identity that feels premium and trustworthy across every touchpoint.",
    challenge:
      "The identity had to balance elegance with clarity, so the brand reads as high quality without becoming complicated or hard to apply.",
    approach:
      "Designed the logo, colour and typography system, brand applications and social design templates in one disciplined visual language.",
    outcome:
      "A premium, consistent identity system that is easy to apply across print, packaging and digital content.",
    cover: "/images/projects/quale/cover",
    gallery: ["/images/projects/quale/cover"],
    marqueeRow: 2,
    order: 26,
    draft: false,
  },
  {
    slug: "andrexchange",
    title: "AndreXchange",
    category: ["Brand"],
    year: "2024",
    role: "Brand & Social Designer",
    tools: ["Canva", "Adobe Photoshop"],
    liveUrl: "https://canva.link/9utur8nbckpxxyr",
    summary: "Crypto social media design bundle from 2024 in purple, white and pink.",
    overview:
      "AndreXchange is a crypto brand. This ten page design bundle from 2024 covers trading, secure transactions and offers, with Andre's Creation credited in the footer.",
    challenge:
      "Crypto posts must build trust fast. Each design had to look secure and rewarding without becoming cluttered.",
    approach:
      "Designed the full social bundle in purple, white and pink, with coin and wallet imagery and a consistent campaign layout.",
    outcome: "A complete crypto social package with one recognisable look across every post.",
    cover: "/images/projects/andrexchange/cover",
    gallery: ["/images/projects/andrexchange/cover"],
    marqueeRow: 1,
    order: 27,
    draft: false,
  },
  {
    slug: "growin",
    title: "growin",
    category: ["Brand"],
    year: "2026",
    role: "Logo & Brand Designer",
    tools: ["Canva", "Adobe Illustrator"],
    liveUrl: "https://canva.link/ovhy5pvn1a1ncte",
    summary: "Geometric G logo with a sprout, constructed on a precise grid.",
    overview:
      "growin is a brand built around growth. The logo is a geometric G with a sprout rising from its centre, shown with its construction grid across eight pages.",
    challenge:
      "The mark had to say growth without a literal leaf illustration, and stay balanced as a single geometric form.",
    approach:
      "Designed the G and sprout symbol on a construction grid, with the grey presentation showing how the mark is built.",
    outcome: "A clean, systematic logo that communicates growth in one confident shape.",
    cover: "/images/projects/growin/cover",
    gallery: ["/images/projects/growin/cover"],
    marqueeRow: 2,
    order: 28,
    draft: false,
  },
  {
    slug: "wallet-app-mobile-ui",
    title: "Wallet App Mobile UI",
    category: ["Product UI"],
    year: "2026",
    role: "Product & UI/UX Designer",
    tools: ["Figma", "Canva"],
    liveUrl: "https://canva.link/j94d6tm2makgumb",
    summary: "Mobile wallet design for payments, top ups, crypto, giftcards and rewards.",
    overview:
      "This mobile UI and UX design for a wallet app runs in blue and white across five pages. It opens with a personal greeting and wallet balance, then add and withdraw actions, quick actions for crypto, giftcards, top up, electricity and betting, rewards and transaction history.",
    challenge:
      "One wallet handling this many services can easily feel crowded. The home screen had to stay simple while everything stayed reachable.",
    approach:
      "Designed the mobile screens, balance header, quick action grid and transaction history in a clean blue system.",
    outcome:
      "A friendly wallet interface that keeps many services organised on one calm home screen.",
    cover: "/images/projects/wallet-app-mobile-ui/cover",
    gallery: ["/images/projects/wallet-app-mobile-ui/cover"],
    marqueeRow: 1,
    order: 29,
    draft: false,
  },
  {
    slug: "kome",
    title: "Kome",
    category: ["Brand"],
    year: "2026",
    role: "Brand & Social Designer",
    tools: ["Canva", "Adobe Illustrator", "Photoshop"],
    liveUrl: "https://canva.link/315yqn7t8wbpsk7",
    summary: "Restaurant and food brand identity with social media design system.",
    overview:
      "Kome is a restaurant and food brand. The project built an identity that makes the food the hero while keeping every design recognisably Kome.",
    challenge:
      "Food brands post constantly. The system had to stay fresh across many posts without drifting off brand or looking repetitive.",
    approach:
      "Designed the logo and identity system, menu and flyer designs, and a social media design system with consistent layout, colour and typography.",
    outcome:
      "A recognisable food brand with a repeatable design system for menus, flyers and daily social content.",
    cover: "/images/projects/kome/cover",
    gallery: ["/images/projects/kome/cover"],
    marqueeRow: 2,
    order: 30,
    draft: false,
  },
  {
    slug: "country-chicken-logo",
    title: "country Chicken Logo",
    category: ["Brand"],
    year: "2026",
    role: "Logo & Brand Designer",
    tools: ["Canva", "Adobe Illustrator"],
    liveUrl: "https://canva.link/6euwbhp2j3xgdym",
    summary: "A bold black chicken logo mark built from one flowing shape.",
    overview:
      'This project is a chicken logo built around a rooster head and a C shaped body, presented in black on white across fifteen pages. The Canva design title is "country Chicken Logo", spelled exactly that way.',
    challenge:
      "The mark had to read as a chicken instantly, with no detail that would break down at small sizes on packaging or signage.",
    approach:
      "Designed the single shape chicken mark and its presentation, keeping the form bold, simple and memorable.",
    outcome:
      "A strong, ownable logo that works in one colour across print, packaging and digital use.",
    cover: "/images/projects/country-chicken-logo/cover",
    gallery: ["/images/projects/country-chicken-logo/cover"],
    marqueeRow: 1,
    order: 31,
    draft: false,
  },
  {
    slug: "polycarp-social",
    title: "Polycarp Beauty Social Media",
    category: ["Brand"],
    year: "2026",
    role: "Brand & Social Designer",
    tools: ["Canva", "Adobe Photoshop"],
    liveUrl: "https://canva.link/70jjsgi9c9x53rr",
    summary: "Beauty social media flyers in brown, black and gold.",
    overview:
      "This project is the social media flyer set for Polycarp Beauty, six pages in brown, black and gold with bold beauty photography and confident headlines.",
    challenge:
      "Beauty feeds are crowded. Each flyer had to feel premium and personal while keeping the Polycarp identity front and centre.",
    approach:
      "Designed the social flyer grid, headline hierarchy, photo treatment and brand placement across the set.",
    outcome: "A consistent, premium social look the brand can post from with confidence.",
    cover: "/images/projects/polycarp-social/cover",
    gallery: ["/images/projects/polycarp-social/cover"],
    marqueeRow: 2,
    order: 32,
    draft: false,
  },
  {
    slug: "natliz",
    title: "NatLiz",
    category: ["Brand"],
    year: "2026",
    role: "Flyer & Brand Designer",
    tools: ["Canva", "Adobe Photoshop"],
    liveUrl: "https://canva.link/9o91shkp87gagrb",
    summary: "Flyer and brand visual design for NatLiz Stores.",
    overview:
      "NatLiz Stores needed bold flyer designs that sell products clearly and carry the store identity.",
    challenge:
      "Retail flyers must show offers fast. Prices, products and brand had to read clearly at a glance, in print and on phone screens.",
    approach:
      "Designed the flyer layouts, product presentation, offer hierarchy and brand visuals including the NatLiz logo treatment inside the designs.",
    outcome:
      "Clear, sales focused flyers the store can reuse for promotions, with consistent branding across every design.",
    cover: "/images/projects/natliz/cover",
    gallery: ["/images/projects/natliz/cover"],
    marqueeRow: 1,
    order: 33,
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

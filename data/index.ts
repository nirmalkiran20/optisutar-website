export const navItems: {
  name: string;
  link: string;
  children?: { name: string; link: string }[];
}[] = [
  { name: "Home", link: "/" },
  { name: "About", link: "/about" },
  { name: "Services", link: "/services" },
  {
    name: "Products",
    link: "/leadflow-crm",
    children: [{ name: "LeadFlow CRM", link: "/leadflow-crm" }],
  },
  { name: "Blog", link: "/blog" },
  { name: "Contact", link: "/contact" },
];

export const gridItems = [
  {
    id: 1,
    title: "We put your brand where your customers are looking",
    description: "",
    className: "lg:col-span-3 md:col-span-6 md:row-span-4 lg:min-h-[60vh]",
    imgClassName: "w-full h-full object-cover object-center",
    titleClassName: "justify-end",
    img: "/card1.jpg",
    spareImg: "",
  },
  {
    id: 2,
    title: "We work with businesses across India and globally",
    description: "",
    className: "lg:col-span-2 md:col-span-3 md:row-span-2",
    imgClassName: "w-full h-full object-cover object-center",
    titleClassName: "justify-start",
    img: "/card5.jpg",
    spareImg: "",
  },
  {
    id: 3,
    title: "Our marketing tool stack",
    description: "Powered by the best",
    className: "lg:col-span-2 md:col-span-3 md:row-span-2",
    imgClassName: "w-full h-full object-cover object-center",
    titleClassName: "justify-center",
    img: "/card3.jpg",
    spareImg: "",
  },
  {
    id: 4,
    title: "Results that speak for themselves",
    description: "Our track record",
    className: "lg:col-span-2 md:col-span-3 md:row-span-1",
    imgClassName: "w-full h-full object-cover object-center",
    titleClassName: "justify-start",
    img: "/card2.jpg",
    spareImg: "",
  },
  {
    id: 5,
    title: "Managing 20+ active campaigns - and growing",
    description: "The Inside Scoop",
    className: "md:col-span-3 md:row-span-2",
    imgClassName: "w-full h-full object-cover object-center",
    titleClassName: "justify-center md:justify-start lg:justify-center",
    img: "/card4.jpg",
    spareImg: "",
  },
  {
    id: 6,
    title: "Ready to grow? Let's talk.",
    description: "",
    className: "lg:col-span-2 md:col-span-3 md:row-span-1",
    imgClassName: "",
    titleClassName: "justify-center md:max-w-full max-w-60 text-center",
    img: "",
    spareImg: "",
  },
];

export const projects = [
  {
    id: 1,
    title: "300% Organic Traffic Growth - E-commerce Brand",
    des: "Executed a full SEO strategy including technical audit, content plan and link building. Took the client from page 3 to top 5 rankings in 6 months.",
    img: "/p1.svg",
    link: "/contact",
  },
  {
    id: 2,
    title: "5x ROAS - Google Ads Campaign for Local Business",
    des: "Managed a complete Google Ads overhaul for a service business. Reduced cost-per-click by 40% while increasing conversions by 5x.",
    img: "/p2.svg",
    link: "/contact",
  },
  {
    id: 3,
    title: "40 Keywords on Page 1 - B2B SaaS Content Strategy",
    des: "Built a full content marketing funnel for a SaaS startup. Researched, planned and published 60+ optimised blog posts resulting in 40 page-1 rankings.",
    img: "/p3.svg",
    link: "/contact",
  },
  {
    id: 4,
    title: "200% More Calls — Local SEO for Healthcare Clinic",
    des: "Optimised Google Business Profile, built local citations and ran a review generation campaign. The clinic doubled inbound calls in 3 months.",
    img: "/p4.svg",
    link: "/contact",
  },
];

export const testimonials = [
  {
    quote: "Optisutar completely transformed our online presence. Within 4 months we were ranking for keywords we never imagined possible. Their transparency and communication throughout was outstanding.",
    name: "Rahul Deshmukh",
    title: "Founder, TechNest Solutions",
  },
  {
    quote: "The Google Ads campaign Optisutar built for us delivered results we had never seen before. Our leads doubled and cost per acquisition dropped by 40%. Highly recommend for any business serious about growth.",
    name: "Priya Sharma",
    title: "Marketing Head, BloomRetail",
  },
  {
    quote: "Working with Optisutar felt like having a full in-house marketing team. They understood our goals deeply and built an SEO strategy that actually moved the needle. Organic traffic up 280% in just 6 months.",
    name: "Amit Kulkarni",
    title: "CEO, Kulkarni Enterprises",
  },
  {
    quote: "The Optisutar team are the real deal — no fluff, no fake promises, just solid work that ranks. Our clinic now gets more calls from Google than from any other source combined.",
    name: "Dr. Sneha Joshi",
    title: "Director, Joshi Wellness Clinic",
  },
  {
    quote: "I was skeptical about digital marketing but Optisutar proved me wrong. Clear roadmap, perfect execution, transparent reporting every step of the way. Best investment we made this year.",
    name: "Vikram Patil",
    title: "Owner, Patil Auto Parts",
  },
];

export const workExperience = [
  { id: 1, title: "AIO - AI Optimisation", desc: "Get recommended by ChatGPT, Gemini and Perplexity. We structure your brand to appear in AI-generated answers.", link: "/services#service-1" },
  { id: 2, title: "GEO - Generative Engine Optimisation", desc: "Get cited in Google AI Overviews and Bing Copilot. We structure your content to be the source AI engines trust.", link: "/services#service-2" },
  { id: 3, title: "AEO - Answer Engine Optimisation", desc: "Win featured snippets, People Also Ask boxes and voice search results by optimising for direct answers.", link: "/services#service-3" },
  { id: 4, title: "AI SEO", desc: "Combine traditional SEO with AI-driven insights to outrank competitors faster and more efficiently.", link: "/services#service-4" },
  { id: 5, title: "PPC - Pay-Per-Click Advertising", desc: "Data-driven Google Ads campaigns built for maximum ROI with complete transparency and regular reporting.", link: "/services#service-5" },
  { id: 6, title: "Google My Business", desc: "Dominate local search and Google Maps with a fully optimised Google Business Profile.", link: "/services#service-6" },
  { id: 7, title: "Reputation Management", desc: "Monitor, protect and improve your online reputation across Google, social media and review platforms.", link: "/services#service-7" },
  { id: 8, title: "Website Design", desc: "Fast, SEO-friendly, conversion-optimised websites that look stunning and rank on Google.", link: "/services#service-8" },
  { id: 9, title: "Social Media Marketing", desc: "Organic and paid social strategies across Instagram, LinkedIn and Facebook to grow your audience and generate leads.", link: "/services#service-9" },
];

export const socialMedia = [
  { id: 1, name: "LinkedIn", href: "https://linkedin.com/company/optisutar" },
  { id: 2, name: "Twitter", href: "https://twitter.com/optisutar" },
  { id: 3, name: "Instagram", href: "https://instagram.com/optisutar" },
];
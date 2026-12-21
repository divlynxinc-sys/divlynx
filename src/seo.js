import { POSTS } from "./blog/posts";
import { FAQS } from "./data/faqs";
import { SERVICES, findService, servicePath } from "./data/services";
import { TAGLINE } from "./site";

/** Change this once if the production domain ever moves. */
export const SITE_URL = "https://divlynx.com";
export const SITE_NAME = "Divlynx";

const HOME_TITLE = "AI Automation & Software Development Company | Divlynx";
const HOME_DESC =
  "AI automation and software development company in Islamabad, working worldwide. AI agents, voice agents, n8n workflows, websites, mobile apps, POS and SEO.";

/** Head tags for a given path. Used by the prerenderer and by client routing. */
export function metaForPath(pathname) {
  if (pathname === "/" || pathname === "") {
    return { title: HOME_TITLE, description: HOME_DESC, canonical: `${SITE_URL}/`, type: "website" };
  }

  if (pathname === "/services" || pathname === "/services/") {
    return {
      title: "AI, Web, App & Software Development Services | Divlynx",
      description:
        "Explore Divlynx services: AI automation, voice agents, n8n, custom software, website and mobile app development, DevOps, games, POS systems, SEO and ads.",
      canonical: `${SITE_URL}/services`,
      type: "website",
    };
  }

  const serviceMatch = pathname.match(/^\/services\/([^/]+)\/?$/);
  const service = serviceMatch && findService(serviceMatch[1]);
  if (service) {
    return {
      title: service.title,
      description: service.description,
      canonical: `${SITE_URL}${servicePath(service)}`,
      type: "website",
      service,
    };
  }

  if (pathname === "/case-studies" || pathname === "/case-studies/") {
    return {
      title: "Case Studies: Web, App, AI & POS Projects | Divlynx",
      description:
        "Real software projects by Divlynx: property and e-commerce websites, marketplaces, AI products, booking platforms and restaurant POS systems.",
      canonical: `${SITE_URL}/case-studies`,
      type: "website",
    };
  }

  if (pathname === "/about" || pathname === "/about/") {
    return {
      title: "About Divlynx | Software Company in Islamabad, Pakistan",
      description:
        "Meet Divlynx, a software and AI automation company in Islamabad, Pakistan, working with clients worldwide. Our founder's vision, approach and ideal clients.",
      canonical: `${SITE_URL}/about`,
      type: "website",
    };
  }

  if (pathname === "/work" || pathname === "/work/") {
    return {
      title: "Our Work: Websites, Apps, AI & POS Projects | Divlynx",
      description:
        "Live projects by Divlynx: property and booking platforms, online stores, an AI resume product and restaurant POS systems, with links you can open and try.",
      canonical: `${SITE_URL}/work`,
      type: "website",
    };
  }

  if (pathname === "/team" || pathname === "/team/") {
    return {
      title: "Our Team | Divlynx, Software Company in Islamabad",
      description:
        "Meet the people behind Divlynx: founders, engineers, AI, mobile and security specialists who scope your project and stay close to it until launch.",
      canonical: `${SITE_URL}/team`,
      type: "website",
    };
  }

  if (pathname === "/careers" || pathname === "/careers/") {
    return {
      title: "Careers at Divlynx, engineering, product and operations",
      description:
        "Learn how hiring works at Divlynx and introduce yourself for engineering, product, design, growth or operations opportunities.",
      canonical: `${SITE_URL}/careers`,
      type: "website",
    };
  }

  if (pathname === "/faq" || pathname === "/faq/") {
    return {
      title: "Divlynx FAQ, pricing, ownership, security and delivery",
      description:
        "Clear answers about Divlynx project fit, pricing, integrations, infrastructure, code ownership, communication, launch and ongoing support.",
      canonical: `${SITE_URL}/faq`,
      type: "website",
    };
  }

  if (pathname === "/free-automation-audit" || pathname === "/free-automation-audit/") {
    return {
      title: "Free AI Automation Audit for Your Business | Divlynx",
      description:
        "Get a free written automation audit: what to automate first, a rough cost and what to leave alone. Takes about a minute to request, no call needed.",
      canonical: `${SITE_URL}/free-automation-audit`,
      type: "website",
    };
  }

  if (pathname === "/blog" || pathname === "/blog/") {
    return {
      title: "AI Automation & Software Development Blog | Divlynx",
      description:
        "Field notes from building AI automation, voice agents and n8n workflows for real companies. No hype, just what worked.",
      canonical: `${SITE_URL}/blog`,
      type: "website",
    };
  }

  if (pathname === "/privacy" || pathname === "/privacy/") {
    return {
      title: "Privacy and cookie notice | Divlynx",
      description: "How Divlynx handles website enquiries, necessary browser storage, external links, and personal information.",
      canonical: `${SITE_URL}/privacy`,
      type: "website",
    };
  }

  const slug = pathname.replace(/^\/blog\//, "").replace(/\/$/, "");
  const post = POSTS.find((p) => p.slug === slug);
  if (post) {
    return {
      title: `${post.title} | Divlynx`,
      description: post.excerpt,
      canonical: `${SITE_URL}/blog/${post.slug}`,
      type: "article",
      post,
    };
  }

  return {
    title: "Page not found | Divlynx",
    description: HOME_DESC,
    canonical: `${SITE_URL}${pathname}`,
    type: "website",
    noindex: true,
  };
}

export function allPaths() {
  return ["/", "/services", ...SERVICES.map(servicePath), "/free-automation-audit", "/work", "/team", "/about", "/careers", "/faq", "/case-studies", "/blog", "/privacy", ...POSTS.map((p) => `/blog/${p.slug}`)];
}

const faqPage = (canonical, faqs) => ({
  "@type": "FAQPage",
  "@id": `${canonical}#faq`,
  mainEntity: faqs.map((item) => ({
    "@type": "Question",
    name: item.q,
    acceptedAnswer: { "@type": "Answer", text: item.a },
  })),
});

const breadcrumbs = (trail) => ({
  "@type": "BreadcrumbList",
  itemListElement: trail.map(([name, path], i) => ({
    "@type": "ListItem",
    position: i + 1,
    name,
    item: `${SITE_URL}${path}`,
  })),
});

/** Schema.org JSON-LD for a path, helps search engines show rich results. */
export function jsonLdForPath(pathname) {
  const meta = metaForPath(pathname);

  const organisation = {
    "@type": "Organization",
    "@id": `${SITE_URL}/#organization`,
    name: SITE_NAME,
    legalName: "Divlynx Pvt. Ltd.",
    slogan: TAGLINE,
    url: SITE_URL,
    logo: {
      "@type": "ImageObject",
      // Dark tile: search engines show logos on white, and the artwork is white.
      url: `${SITE_URL}/assets/brand/divlynx-logo-square-dark.png`,
      contentUrl: `${SITE_URL}/assets/brand/divlynx-logo-square-dark.png`,
      width: 512,
      height: 512,
    },
    image: `${SITE_URL}/assets/brand/divlynx-og.jpg`,
    email: "divlynx.inc@gmail.com",
    telephone: "+92 309 5222648",
    address: {
      "@type": "PostalAddress",
      addressLocality: "Islamabad",
      addressRegion: "Islamabad Capital Territory",
      addressCountry: "PK",
    },
    description: HOME_DESC,
    areaServed: "Worldwide",
    knowsAbout: SERVICES.map((s) => s.serviceType),
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "sales and customer enquiries",
      email: "divlynx.inc@gmail.com",
      telephone: "+92 309 5222648",
      availableLanguage: ["English", "Urdu"],
    },
    sameAs: [
      "https://www.linkedin.com/company/divlynx/",
      "https://www.instagram.com/divlynxinc",
    ],
  };

  const website = {
    "@type": "WebSite",
    "@id": `${SITE_URL}/#website`,
    url: SITE_URL,
    name: SITE_NAME,
    inLanguage: "en",
    publisher: { "@id": `${SITE_URL}/#organization` },
  };

  const webpage = {
    "@type": meta.type === "article" ? "Article" : "WebPage",
    "@id": `${meta.canonical}#webpage`,
    url: meta.canonical,
    name: meta.title,
    description: meta.description,
    inLanguage: "en",
    isPartOf: { "@id": `${SITE_URL}/#website` },
    about: { "@id": `${SITE_URL}/#organization` },
    // Points image-picking search results at the brand share image.
    primaryImageOfPage: {
      "@type": "ImageObject",
      url: `${SITE_URL}/assets/brand/divlynx-og.jpg`,
      width: 1200,
      height: 630,
    },
  };

  if (meta.type === "article" && meta.post) {
    return [
      organisation,
      website,
      webpage,
      {
        "@type": "BlogPosting",
        headline: meta.post.title,
        image: `${SITE_URL}/assets/brand/divlynx-og.jpg`,
        description: meta.post.excerpt,
        datePublished: meta.post.date,
        dateModified: meta.post.date,
        author: { "@type": "Organization", name: SITE_NAME, url: SITE_URL },
        publisher: { "@id": `${SITE_URL}/#organization` },
        mainEntityOfPage: { "@id": `${meta.canonical}#webpage` },
        inLanguage: "en",
        keywords: meta.post.tags.join(", "),
      },
    ];
  }

  if (meta.service) {
    const { service } = meta;
    return [
      organisation,
      website,
      webpage,
      {
        "@type": "Service",
        "@id": `${meta.canonical}#service`,
        name: service.name,
        serviceType: service.serviceType,
        description: service.description,
        url: meta.canonical,
        provider: { "@id": `${SITE_URL}/#organization` },
        areaServed: "Worldwide",
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: service.includesTitle,
          itemListElement: service.includes.map((item) => ({
            "@type": "Offer",
            itemOffered: { "@type": "Service", name: item.title, description: item.body },
          })),
        },
      },
      breadcrumbs([["Home", "/"], ["Services", "/services"], [service.name, servicePath(service)]]),
      faqPage(meta.canonical, service.faqs),
    ];
  }

  if (meta.canonical === `${SITE_URL}/services`) {
    return [
      organisation,
      website,
      webpage,
      {
        "@type": "ItemList",
        "@id": `${meta.canonical}#list`,
        itemListElement: SERVICES.map((s, i) => ({
          "@type": "ListItem",
          position: i + 1,
          name: s.name,
          url: `${SITE_URL}${servicePath(s)}`,
        })),
      },
    ];
  }

  if (meta.canonical === `${SITE_URL}/faq`) {
    return [
      organisation,
      website,
      webpage,
      faqPage(meta.canonical, FAQS),
    ];
  }

  return [organisation, website, webpage];
}

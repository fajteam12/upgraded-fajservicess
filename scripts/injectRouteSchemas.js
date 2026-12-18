import fs from "node:fs";
import path from "node:path";
import servicesPageData from "../src/data/servicesPageData.js";
import airPurifierHumidifierData from "../src/data/servicePages/airPurifierHumidifier/index.js";
import garmentSteamerData from "../src/data/servicePages/garmentSteamer/index.js";
import contactFaqData from "../src/data/contactFaqData.js";
import { SERVICE_LINES, SERVICE_LINE_BY_PATH } from "../src/data/serviceHierarchy.js";
import {
  SITE_ORIGIN,
  buildAboutPageSchema,
  buildAreaPageSchema,
  buildBlogPostSchema,
  buildBrandHubSchema,
  buildBrandPageSchema,
  buildContactPageSchema,
  buildCoverageAreaHubSchema,
  buildServiceLineHubSchema,
  buildServicesHubSchema,
  buildSimplePageSchema,
  buildStandaloneFaqPageSchema,
  buildSubServiceSchema,
  resolveBlogIsoDate,
  toAbsoluteUrl,
} from "../src/utils/schemaBuilders.js";

function escapeHtml(value = "") {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/"/g, "&quot;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

function serializeJsonLd(schema) {
  return JSON.stringify(schema).replace(/<\//g, "<\\/");
}

function readJsonIfExists(filePath) {
  try {
    if (fs.existsSync(filePath)) {
      return JSON.parse(fs.readFileSync(filePath, "utf8"));
    }
  } catch {
    // Ignore malformed optional JSON
  }
  return null;
}

const UPPERCASE_WORDS = new Set(["ac", "amc", "pcb", "mep", "jlt", "jbr", "jvc", "jvt", "dip", "dmcc", "difc", "dubai", "uae", "lg", "skm", "bbq"]);

function slugToTitle(slug = "") {
  return String(slug)
    .replace(/^\/+|\/+$/g, "")
    .split("-")
    .filter(Boolean)
    .map((word) => {
      const lower = word.toLowerCase();
      if (UPPERCASE_WORDS.has(lower) && lower !== "dubai") return lower.toUpperCase();
      return lower.charAt(0).toUpperCase() + lower.slice(1);
    })
    .join(" ");
}

function extractRoutesFromRouter(rootDir) {
  const routesFile = path.join(rootDir, "src", "Routes", "Routes.jsx");
  if (!fs.existsSync(routesFile)) return [];
  const raw = fs.readFileSync(routesFile, "utf8");
  const matches = [...raw.matchAll(/path:\s*"([^"]+)"\s*,\s*element:\s*<Components\./g)];
  const unique = new Set();
  for (const m of matches) {
    const p = m[1];
    if (!p || p.includes(":") || p.includes("*") || p === "/") continue;
    unique.add(p.endsWith("/") ? p : `${p}/`);
  }
  return [...unique];
}

const DEFAULT_SOCIAL_IMAGE =
  "https://imagedelivery.net/7jVKF8FS0aEmjeSSRZqLyA/new-homepage-design-images/hero-image-desktop/full";

function buildHeadMarkup({ routePath, seo, schema }) {
  const title = escapeHtml(seo.title || "FAJ Technical Services L.L.C");
  const description = escapeHtml(seo.description || "");
  const keywords = escapeHtml(seo.keywords || "");
  const author = escapeHtml(seo.author || "FAJ Technical Services L.L.C");
  const url = escapeHtml(toAbsoluteUrl(seo.url || routePath));
  const image = escapeHtml(seo.image || DEFAULT_SOCIAL_IMAGE);
  const lang = routePath.includes("تصليح-مكيفات") ? "ar" : "en";

  const tags = [
    `<title>${title}</title>`,
    description ? `<meta name="description" content="${description}" />` : "",
    keywords ? `<meta name="keywords" content="${keywords}" />` : "",
    `<meta name="author" content="${author}" />`,
    `<meta name="robots" content="index, follow" />`,
    `<link rel="canonical" href="${url}" />`,
    `<link rel="alternate" hreflang="${lang}" href="${url}" />`,
    `<link rel="alternate" hreflang="x-default" href="${url}" />`,
    `<meta property="og:type" content="${seo.ogType || "website"}" />`,
    `<meta property="og:locale" content="${lang === "ar" ? "ar_AE" : "en_US"}" />`,
    `<meta property="og:title" content="${title}" />`,
    description ? `<meta property="og:description" content="${description}" />` : "",
    `<meta property="og:url" content="${url}" />`,
    `<meta property="og:image" content="${image}" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:site" content="@FAJTechnical" />`,
    `<meta name="twitter:title" content="${title}" />`,
    description ? `<meta name="twitter:description" content="${description}" />` : "",
    `<meta name="twitter:image" content="${image}" />`,
    `<script type="application/ld+json" data-route-schema="${escapeHtml(routePath)}">${serializeJsonLd(schema)}</script>`,
  ].filter(Boolean);

  return tags.join("\n  ");
}

function getAllRouteEntries(rootDir) {
  const entries = new Map();
  const addEntry = (routePath, seo, schema) => {
    const normalized = routePath.endsWith("/") ? routePath : `${routePath}/`;
    entries.set(normalized, { routePath: normalized, seo, schema });
  };

  // 1. Services Hub
  addEntry(
    "/services/",
    servicesPageData.seo,
    buildServicesHubSchema({
      seo: servicesPageData.seo,
      services: SERVICE_LINES.map((line) => ({
        title: line.name,
        btnLink: line.path,
      })),
    })
  );

  // 2. FAQs Page
  const faqFiles = [
    "data/AcData/AcFaqs/AcRepairFaqs.json",
    "data/HomeAppData/FAQs/WashingmachineRepairServiceFaqs.json",
    "data/HomeAppData/FAQs/HomeappRefrigeratorServicefaqs.json",
    "data/HomeAppData/FAQs/DishwasherRepairFaqs.json",
    "data/HomeAppData/FAQs/VacuumCleanerHomeappFaqs.json",
    "data/coffeemachinesserviceFaqs.json",
  ];
  const combinedFaqs = faqFiles.flatMap(
    (rel) => readJsonIfExists(path.join(rootDir, "public", rel)) || []
  );
  const faqSeo = {
    title: "FAQ | Frequently Asked Questions Services Home & Commercial",
    description:
      "FAQ - Find answers to common problem questions about home / office repair services in Dubai. Explore the section for helpful insights into what we offer.",
    url: `${SITE_ORIGIN}/faqs/`,
    breadcrumbs: [
      { name: "Home", url: `${SITE_ORIGIN}/` },
      { name: "FAQs", url: `${SITE_ORIGIN}/faqs/` },
    ],
  };
  addEntry("/faqs/", faqSeo, buildStandaloneFaqPageSchema({ seo: faqSeo, faqs: combinedFaqs }));

  // 3. Contact Page
  const contactSeo = {
    title: "Contact Us for Service Center Near Me and Repairs | FAJ Dubai",
    description:
      "Reach out to FAJ Technical Service for any inquiries or to schedule maintenance services, & discover how we can help you with your home / office needs.",
    url: `${SITE_ORIGIN}/contact-us/`,
    image: "https://imagedelivery.net/7jVKF8FS0aEmjeSSRZqLyA/page_heading_1/public",
    breadcrumbs: [
      { name: "Home", url: `${SITE_ORIGIN}/` },
      { name: "Contact Us", url: `${SITE_ORIGIN}/contact-us/` },
    ],
  };
  addEntry(
    "/contact-us/",
    contactSeo,
    buildContactPageSchema({ seo: contactSeo, faqs: contactFaqData?.questions || [] })
  );

  // 4. About Page
  const aboutSeo = {
    title: "Our Story: About us | Who We Are | FAJ Technical Services L.L.C",
    description:
      "Discover the story behind FAJ Tech and learn about our commitment to quality repair services. Find out who we are and what drives us to serve you better.",
    url: `${SITE_ORIGIN}/about-us/`,
    breadcrumbs: [
      { name: "Home", url: `${SITE_ORIGIN}/` },
      { name: "About Us", url: `${SITE_ORIGIN}/about-us/` },
    ],
  };
  addEntry("/about-us/", aboutSeo, buildAboutPageSchema({ seo: aboutSeo }));

  // 5. Testimonials & Blog List
  const testimonialsSeo = {
    title: "Testimonials: Our Client's Experiences | FAJ Technical Dubai",
    description:
      "Find out what our customers are expressing regarding their experiences with FAJ. Read testimonial to see how we exceed expectations with our services.",
    url: `${SITE_ORIGIN}/testimonials/`,
    image: "https://imagedelivery.net/7jVKF8FS0aEmjeSSRZqLyA/page_heading_1/public",
    breadcrumbs: [
      { name: "Home", url: `${SITE_ORIGIN}/` },
      { name: "Testimonials", url: `${SITE_ORIGIN}/testimonials/` },
    ],
  };
  addEntry(
    "/testimonials/",
    testimonialsSeo,
    buildSimplePageSchema({ seo: testimonialsSeo, pageType: "WebPage" })
  );

  const blogsSeo = {
    title: "Blog & Updates | Appliance & HVAC Maintenance Guides | FAJ Dubai",
    description:
      "Read expert maintenance guides, repair tips, and industry updates from FAJ Technical Services L.L.C in Dubai.",
    url: `${SITE_ORIGIN}/blogs/`,
    breadcrumbs: [
      { name: "Home", url: `${SITE_ORIGIN}/` },
      { name: "Blog", url: `${SITE_ORIGIN}/blogs/` },
    ],
  };
  addEntry(
    "/blogs/",
    blogsSeo,
    buildSimplePageSchema({ seo: blogsSeo, pageType: "CollectionPage" })
  );

  // Helper builders for area & brand lists used by hubs and sub-services
  const routerPaths = extractRoutesFromRouter(rootDir);
  const acAreas = routerPaths.filter((p) =>
    p.startsWith("/services/air-conditioning-repair/coverage-area/") &&
    p !== "/services/air-conditioning-repair/coverage-area/"
  );
  const haAreas = routerPaths.filter((p) =>
    p.startsWith("/services/home-appliances-repair/coverage-area/") &&
    p !== "/services/home-appliances-repair/coverage-area/"
  );
  const acBrands = routerPaths.filter((p) =>
    p.startsWith("/services/air-conditioning-repair/brands/") &&
    p !== "/services/air-conditioning-repair/brands/"
  );
  const haBrands = routerPaths.filter((p) =>
    p.startsWith("/services/home-appliances-repair/brands/") &&
    p !== "/services/home-appliances-repair/brands/"
  );
  const coffeeBrands = routerPaths.filter((p) =>
    p.startsWith("/services/coffee-machine/brands/") &&
    p !== "/services/coffee-machine/brands/"
  );

  const toAreaObjects = (paths) =>
    paths.map((p) => ({
      name: slugToTitle(p.split("/").filter(Boolean).pop())
        .replace(/^Ac Repair In /i, "")
        .replace(/^Appliances Repair In /i, ""),
      url: `${SITE_ORIGIN}${p}`,
    }));

  const toBrandObjects = (paths) =>
    paths.map((p) => ({
      name: slugToTitle(p.split("/").filter(Boolean).pop()),
      url: `${SITE_ORIGIN}${p}`,
    }));

  const acAreaObjects = toAreaObjects(acAreas);
  const haAreaObjects = toAreaObjects(haAreas);
  const acBrandObjects = toBrandObjects(acBrands);
  const haBrandObjects = toBrandObjects(
    haBrands.filter((p) => !p.includes("sage-coffee-machine"))
  );
  const coffeeBrandObjects = [
    ...toBrandObjects(coffeeBrands),
    {
      name: "Sage",
      url: `${SITE_ORIGIN}/services/home-appliances-repair/brands/sage-coffee-machine-repair-and-service-in-dubai/`,
    },
  ];
  const vacuumBrandObjects = [
    {
      name: "Ecovacs",
      url: `${SITE_ORIGIN}/services/home-appliances-repair/ecovacs-vacuum-cleaner-repair-and-service-in-dubai/`,
    },
    {
      name: "Roborock",
      url: `${SITE_ORIGIN}/services/home-appliances-repair/roborock-vacuum-cleaner-repair-service-in-dubai/`,
    },
    { name: "Dyson" },
    { name: "Shark" },
    { name: "Dreame" },
    { name: "Xiaomi" },
  ];
  const kitchenBrandObjects = [
    {
      name: "Rational",
      url: `${SITE_ORIGIN}/services/kitchen-equipment-maintenance/rational-commercial-kitchen-equipment-repair-and-maintenance-service-dubai/`,
    },
    {
      name: "Unox",
      url: `${SITE_ORIGIN}/services/kitchen-equipment-maintenance/unox-commercial-oven-repair-and-maintenance-service-dubai/`,
    },
  ];

  // 6. Consolidated Service Pages (Air Purifier & Garment Steamer)
  for (const data of [airPurifierHumidifierData, garmentSteamerData]) {
    const routePath = new URL(data.seo.url).pathname;
    addEntry(
      routePath,
      data.seo,
      buildSubServiceSchema({
        seo: data.seo,
        service: {
          name: data.seo.businessName || data.seo.title,
          serviceType: Array.isArray(data.seo.serviceType)
            ? data.seo.serviceType.join(", ")
            : data.seo.serviceType,
          description: data.seo.description,
        },
        parentServiceUrl: `${SITE_ORIGIN}/services/home-appliances-repair/`,
        pricingItems: data.pricing?.items || [],
        faqs: data.faqs?.items || [],
        areas: haAreaObjects,
        brands: data.brands?.items || [],
      })
    );
  }

  // 7. Blog Posts from public/data/blog.json
  const blogPosts = readJsonIfExists(path.join(rootDir, "public", "data", "blog.json")) || [];
  for (const post of blogPosts) {
    if (!post?.slug) continue;
    const routePath = `/blog/${post.slug}/`;
    const postUrl = `${SITE_ORIGIN}${routePath}`;
    const faqs = [];
    for (let i = 1; i <= 15; i += 1) {
      const q = post[`sec_faq_h3_${i}`];
      const a = post[`sec_faq_h3_p_${i}`];
      if (q && a) {
        faqs.push({ question: String(q), answer: String(a).replace(/<[^>]*>/g, "").trim() });
      }
    }
    const postSeo = {
      title: post.metatitle || post.title || "",
      description: post.metadesc || post.shortdesc || "",
      url: postUrl,
      ogType: "article",
      image: post.img
        ? `https://imagedelivery.net/7jVKF8FS0aEmjeSSRZqLyA/${post.img}/public`
        : "",
      breadcrumbs: [
        { name: "Home", url: `${SITE_ORIGIN}/` },
        { name: "Blog", url: `${SITE_ORIGIN}/blogs/` },
        { name: post.title || post.metatitle || slugToTitle(post.slug), url: postUrl },
      ],
    };
    const isoDate = resolveBlogIsoDate(post, blogPosts);
    addEntry(
      routePath,
      postSeo,
      buildBlogPostSchema({
        seo: postSeo,
        post: {
          title: post.title || postSeo.title,
          description: postSeo.description,
          url: postUrl,
          image: postSeo.image,
          datePublished: isoDate,
          dateModified: isoDate,
        },
        faqs,
      })
    );
  }

  // 8. Remaining Router Paths (Service Line Hubs, Coverage Hubs, Areas, Brand Hubs, Brands, Sub-services)
  const routeFaqMap = {
    "/services/plumbing-services-in-dubai/": "data/PlumbingServiceFAQs.json",
    "/services/electrical-services-in-dubai/": "data/ElectricalServiceFAQs.json",
    "/services/mep-services-in-dubai/": "data/MepServiceFAQs.json",
    "/services/commercial-washing-machine-repair/":
      "data/CommercialLaundryEquipData/FAQs/CommercialWashingMachineRepairFaqs.json",
    "/services/air-conditioning-repair/تصليح-مكيفات-الهواء-خدمة-وصيانة-دبي/":
      "data/AcData/AcFaqs/AcServiceInDubaiArabicDetailFaqs.json",
    "/dubai/near-me/": "data/DubaiData/FAQs/NearMeFaqs.json",
    "/dubai/ac-repair-near-me/": "data/CommercialLaundryEquipData/FAQs/AcRepairNearMeFaqs.json",
    "/dubai/refrigerator-repair-near-me/":
      "data/DubaiData/FAQs/RefrigeratorRepairNearMeFaqs.json",
    "/dubai/washing-machine-repair-near-me/":
      "data/DubaiData/FAQs/WashingMachineRepairNearMeFaqs.json",
  };

  for (const routePath of routerPaths) {
    if (entries.has(routePath)) continue;
    const fullUrl = `${SITE_ORIGIN}${routePath}`;
    const segments = routePath.replace(/^\/+|\/+$/g, "").split("/");

    // Coverage-Area Hubs
    if (routePath === "/services/air-conditioning-repair/coverage-area/") {
      const seo = {
        title: "AC Repair & Maintenance Coverage Areas in Dubai | FAJ",
        description: "Explore all Dubai communities covered by FAJ for AC repair, cleaning, and maintenance.",
        url: fullUrl,
        listName: "Dubai areas covered for AC repair and maintenance",
        breadcrumbs: [
          { name: "Home", url: `${SITE_ORIGIN}/` },
          { name: "Services", url: `${SITE_ORIGIN}/services/` },
          { name: "Air Conditioning Repair", url: `${SITE_ORIGIN}/services/air-conditioning-repair/` },
          { name: "Coverage Area", url: fullUrl },
        ],
      };
      addEntry(
        routePath,
        seo,
        buildCoverageAreaHubSchema({
          seo,
          areas: acAreas.map((p) => ({
            name: slugToTitle(p.split("/").filter(Boolean).pop()),
            serviceName: `AC Repair in ${slugToTitle(p.split("/").filter(Boolean).pop())}`,
            url: `${SITE_ORIGIN}${p}`,
          })),
        })
      );
      continue;
    }

    if (routePath === "/services/home-appliances-repair/coverage-area/") {
      const seo = {
        title: "Home Appliances Repair Coverage Areas in Dubai | FAJ",
        description: "Explore all Dubai communities covered by FAJ for home appliance repair and servicing.",
        url: fullUrl,
        listName: "Dubai areas covered for home appliances repair",
        breadcrumbs: [
          { name: "Home", url: `${SITE_ORIGIN}/` },
          { name: "Services", url: `${SITE_ORIGIN}/services/` },
          { name: "Home Appliances Repair", url: `${SITE_ORIGIN}/services/home-appliances-repair/` },
          { name: "Coverage Area", url: fullUrl },
        ],
      };
      addEntry(
        routePath,
        seo,
        buildCoverageAreaHubSchema({
          seo,
          areas: haAreas.map((p) => ({
            name: slugToTitle(p.split("/").filter(Boolean).pop()),
            serviceName: `Appliance Repair in ${slugToTitle(p.split("/").filter(Boolean).pop())}`,
            url: `${SITE_ORIGIN}${p}`,
          })),
        })
      );
      continue;
    }

    // Area Pages (206+)
    if (routePath.includes("/coverage-area/")) {
      const isAc = routePath.includes("/air-conditioning-repair/");
      const areaSlug = segments[segments.length - 1];
      const areaName = slugToTitle(areaSlug).replace(/^Ac Repair In /i, "").replace(/^Appliances Repair In /i, "");
      const parentHub = isAc
        ? `${SITE_ORIGIN}/services/air-conditioning-repair/`
        : `${SITE_ORIGIN}/services/home-appliances-repair/`;
      const seo = {
        title: isAc
          ? `AC Repair and AC Maintenance Service in ${areaName} | FAJ`
          : `Home Appliances Repair and Service in ${areaName} | FAJ`,
        description: isAc
          ? `On-site AC repair, AC cleaning, and maintenance services in ${areaName}, Dubai by FAJ Technical Services L.L.C.`
          : `On-site washing machine, refrigerator, dishwasher, oven, and appliance repair in ${areaName}, Dubai by FAJ Technical Services L.L.C.`,
        url: fullUrl,
        breadcrumbs: [
          { name: "Home", url: `${SITE_ORIGIN}/` },
          { name: "Services", url: `${SITE_ORIGIN}/services/` },
          { name: isAc ? "Air Conditioning Repair" : "Home Appliances Repair", url: parentHub },
          { name: "Coverage Area", url: `${parentHub}coverage-area/` },
          { name: areaName, url: fullUrl },
        ],
      };
      addEntry(
        routePath,
        seo,
        buildAreaPageSchema({
          seo,
          area: { name: areaName, city: "Dubai" },
          service: {
            name: isAc ? `AC Repair and Maintenance in ${areaName}` : `Home Appliances Repair in ${areaName}`,
            serviceType: isAc ? "Air conditioner repair and maintenance" : "Home appliance repair and maintenance",
            description: seo.description,
          },
          parentServiceUrl: isAc
            ? `${SITE_ORIGIN}/services/air-conditioning-repair/ac-service/`
            : `${SITE_ORIGIN}/services/home-appliances-repair/appliances-repair-service/`,
        })
      );
      continue;
    }

    // Brand Hubs
    if (
      routePath === "/services/air-conditioning-repair/brands/" ||
      routePath === "/services/home-appliances-repair/brands/" ||
      routePath === "/services/coffee-machine/brands/"
    ) {
      const parentPath = `/${segments.slice(0, 2).join("/")}/`;
      const parentTitle = slugToTitle(segments[1]);
      const list = routePath.includes("air-conditioning")
        ? acBrands
        : routePath.includes("home-appliances")
          ? haBrands
          : coffeeBrands;
      const seo = {
        title: `${parentTitle} Brands We Service in Dubai | FAJ`,
        description: `Independent repair and maintenance services for major ${parentTitle.toLowerCase()} brands in Dubai.`,
        url: fullUrl,
        listName: `${parentTitle} brands serviced by FAJ`,
        breadcrumbs: [
          { name: "Home", url: `${SITE_ORIGIN}/` },
          { name: "Services", url: `${SITE_ORIGIN}/services/` },
          { name: parentTitle, url: `${SITE_ORIGIN}${parentPath}` },
          { name: "Brands", url: fullUrl },
        ],
      };
      addEntry(
        routePath,
        seo,
        buildBrandHubSchema({
          seo,
          brands: list.map((p) => ({
            name: slugToTitle(p.split("/").filter(Boolean).pop()),
            url: `${SITE_ORIGIN}${p}`,
          })),
        })
      );
      continue;
    }

    // Brand Pages
    if (routePath.includes("/brands/")) {
      const brandSlug = segments[segments.length - 1];
      const brandName = slugToTitle(brandSlug);
      const parentPath = `/${segments.slice(0, 2).join("/")}/`;
      const parentTitle = slugToTitle(segments[1]);
      const seo = {
        title: `${brandName} ${parentTitle} & Maintenance in Dubai | FAJ`,
        description: `Independent ${brandName} repair, servicing, and maintenance in Dubai by FAJ Technical Services L.L.C.`,
        url: fullUrl,
        breadcrumbs: [
          { name: "Home", url: `${SITE_ORIGIN}/` },
          { name: "Services", url: `${SITE_ORIGIN}/services/` },
          { name: parentTitle, url: `${SITE_ORIGIN}${parentPath}` },
          { name: "Brands", url: `${SITE_ORIGIN}${parentPath}brands/` },
          { name: brandName, url: fullUrl },
        ],
      };
      addEntry(
        routePath,
        seo,
        buildBrandPageSchema({
          seo,
          brand: { name: brandName },
          service: {
            name: `${brandName} Repair and Maintenance in Dubai`,
            serviceType: `${parentTitle} (${brandName})`,
            description: seo.description,
          },
          parentServiceUrl: `${SITE_ORIGIN}${parentPath}`,
        })
      );
      continue;
    }

    // Service Line Hubs (2 segments under /services/<line>/)
    if (segments[0] === "services" && segments.length === 2) {
      const lineConfig = SERVICE_LINE_BY_PATH[routePath];
      const lineName = lineConfig?.name || slugToTitle(segments[1]);
      const lineFaqPath = routeFaqMap[routePath];
      const lineFaqs = lineFaqPath
        ? readJsonIfExists(path.join(rootDir, "public", lineFaqPath)) || []
        : [];
      const seo = {
        title: `${lineName} Services in Dubai | FAJ Technical Services L.L.C`,
        description: `Professional ${lineName.toLowerCase()} installation, repair, and maintenance services in Dubai by FAJ Technical Services L.L.C.`,
        url: fullUrl,
        breadcrumbs: [
          { name: "Home", url: `${SITE_ORIGIN}/` },
          { name: "Services", url: `${SITE_ORIGIN}/services/` },
          { name: lineName, url: fullUrl },
        ],
      };
      addEntry(
        routePath,
        seo,
        buildServiceLineHubSchema({
          seo,
          service: {
            name: lineName,
            serviceType: lineConfig?.serviceType || lineName,
            description: seo.description,
          },
          subServices: (lineConfig?.subServices || []).map((sub) => ({
            name: sub.name,
            url: `${SITE_ORIGIN}${sub.path}`,
          })),
          faqs: lineFaqs,
        })
      );
      continue;
    }

    // All remaining sub-service & location-near-me pages
    if (segments[0] === "services" || segments[0] === "dubai") {
      const isArabicAc =
        routePath === "/services/air-conditioning-repair/تصليح-مكيفات-الهواء-خدمة-وصيانة-دبي/";
      const faqRelPath = routeFaqMap[routePath];
      const pageFaqs = faqRelPath
        ? readJsonIfExists(path.join(rootDir, "public", faqRelPath)) || []
        : [];

      const pageName = isArabicAc
        ? "تصليح مكيفات الهواء خدمة وصيانة في دبي"
        : slugToTitle(segments[segments.length - 1]);
      const parentPath = segments.length >= 2 && segments[0] === "services"
        ? `/${segments.slice(0, 2).join("/")}/`
        : "/services/";
      const seo = {
        title: isArabicAc
          ? "تصليح مكيفات الهواء خدمة وصيانة في دبي | FAJ"
          : `${pageName} in Dubai | FAJ Technical Services L.L.C`,
        description: isArabicAc
          ? "خدمات تصليح وصيانة وتنظيف مكيفات الهواء في دبي من شركة FAJ للخدمات الفنية."
          : `Reliable ${pageName.toLowerCase()} in Dubai by FAJ Technical Services L.L.C. Call +971 4 330 0002 or book online.`,
        url: fullUrl,
        breadcrumbs: [
          { name: "Home", url: `${SITE_ORIGIN}/` },
          { name: "Services", url: `${SITE_ORIGIN}/services/` },
          ...(segments.length >= 3 && segments[0] === "services"
            ? [{ name: slugToTitle(segments[1]), url: `${SITE_ORIGIN}${parentPath}` }]
            : []),
          { name: pageName, url: fullUrl },
        ],
      };
      let subAreas = [];
      let subBrands = [];
      if (routePath.startsWith("/services/air-conditioning-repair/")) {
        subAreas = acAreaObjects;
        subBrands = acBrandObjects;
      } else if (routePath === "/services/home-appliances-repair/robot-vacuum-cleaner-repair/") {
        subAreas = haAreaObjects;
        subBrands = vacuumBrandObjects;
      } else if (routePath.startsWith("/services/home-appliances-repair/")) {
        subAreas = haAreaObjects;
        subBrands = haBrandObjects;
      } else if (routePath.startsWith("/services/coffee-machine/")) {
        subBrands = coffeeBrandObjects;
      } else if (routePath.startsWith("/services/kitchen-equipment-maintenance/")) {
        subBrands = kitchenBrandObjects;
      }

      addEntry(
        routePath,
        seo,
        buildSubServiceSchema({
          seo,
          service: { name: pageName, serviceType: pageName, description: seo.description },
          parentServiceUrl: `${SITE_ORIGIN}${parentPath}`,
          faqs: pageFaqs,
          areas: subAreas,
          brands: subBrands,
          inLanguage: isArabicAc ? "ar" : "en",
        })
      );
      continue;
    }

    // All remaining company, policy, portfolio, and utility pages
    const rawLastSeg = segments[segments.length - 1] || "Page";
    const isProjectRoute = rawLastSeg.toLowerCase() === "project";
    const pageName = isProjectRoute ? "Our Projects" : slugToTitle(rawLastSeg);
    const isAboutLike = /^(who-we-are|our-vision-and-mission|our-history|our-team)$/i.test(
      rawLastSeg
    );
    const isCollectionLike = /^(our-portfolio|project|career)$/i.test(
      rawLastSeg
    );
    const seo = {
      title: isProjectRoute
        ? "Our Projects | HVAC, Kitchen & Appliance Projects | FAJ Dubai"
        : `${pageName} | FAJ Technical Services L.L.C`,
      description: isProjectRoute
        ? "Explore completed residential and commercial HVAC, refrigeration, kitchen equipment, and appliance maintenance projects by FAJ Technical Services L.L.C in Dubai."
        : `${pageName} - FAJ Technical Services L.L.C in Dubai, UAE. Residential and commercial AC, home appliances, kitchen, and refrigeration maintenance since 2010.`,
      url: fullUrl,
      breadcrumbs: [
        { name: "Home", url: `${SITE_ORIGIN}/` },
        { name: pageName, url: fullUrl },
      ],
    };
    addEntry(
      routePath,
      seo,
      isAboutLike
        ? buildAboutPageSchema({ seo })
        : buildSimplePageSchema({
            seo,
            pageType: isCollectionLike ? "CollectionPage" : "WebPage",
          })
    );
  }

  return [...entries.values()];
}

export function injectRouteSchemas(distDir = path.resolve(process.cwd(), "dist")) {
  const rootDir = process.cwd();
  const indexHtmlPath = path.join(distDir, "index.html");
  if (!fs.existsSync(indexHtmlPath)) return;

  const baseHtml = fs.readFileSync(indexHtmlPath, "utf8");
  if (!baseHtml.includes("</head>")) return;

  const routeEntries = getAllRouteEntries(rootDir);
  for (const entry of routeEntries) {
    const headMarkup = buildHeadMarkup(entry);
    const routeHtml = baseHtml.replace("</head>", `  ${headMarkup}\n</head>`);
    const relativeDir = entry.routePath.replace(/^\/+|\/+$/g, "");
    const targetDir = relativeDir ? path.join(distDir, relativeDir) : distDir;
    fs.mkdirSync(targetDir, { recursive: true });
    fs.writeFileSync(path.join(targetDir, "index.html"), routeHtml, "utf8");
  }

  console.log(`[injectRouteSchemas] Generated static schema HTML for ${routeEntries.length} routes.`);
}

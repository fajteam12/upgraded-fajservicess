export const SITE_ORIGIN = "https://www.fajservices.ae";
export const ORG_ID = `${SITE_ORIGIN}/#organization`;
export const WEBSITE_ID = `${SITE_ORIGIN}/#website`;

/**
 * Normalizes a relative path or absolute URL into a canonical trailing-slash URL.
 */
export function toAbsoluteUrl(pathOrUrl = "/") {
  const raw = String(pathOrUrl || "/").trim();
  const withOrigin = /^https?:\/\//i.test(raw)
    ? raw
    : `${SITE_ORIGIN}${raw.startsWith("/") ? raw : `/${raw}`}`;
  const [withoutHash] = withOrigin.split("#");
  const [withoutQuery] = withoutHash.split("?");
  return withoutQuery.endsWith("/") ? withoutQuery : `${withoutQuery}/`;
}

/**
 * Extracts a numeric price from strings like "AED 215" or "Starting from AED 1,200".
 */
export function extractNumericPrice(priceText) {
  const match = String(priceText || "").replace(/,/g, "").match(/(\d+(?:\.\d+)?)/);
  return match ? Number(match[1]) : null;
}

/**
 * Extracts warranty days from badge/title/description text (e.g. "50-Day Warranty" -> 50).
 */
export function extractWarrantyDays(text) {
  const match = String(text || "").match(/(\d+)\s*[- ]?day/i);
  return match ? Number(match[1]) : null;
}

/**
 * Builds a BreadcrumbList node linked to the page URL.
 */
export function buildBreadcrumbNode(breadcrumbs = [], pageUrl) {
  const normalizedPageUrl = toAbsoluteUrl(pageUrl);
  const safeCrumbs =
    Array.isArray(breadcrumbs) && breadcrumbs.length > 0
      ? breadcrumbs
      : [{ name: "Home", url: `${SITE_ORIGIN}/` }];

  const lastCrumbName = safeCrumbs[safeCrumbs.length - 1]?.name;

  return {
    "@type": "BreadcrumbList",
    "@id": `${normalizedPageUrl}#breadcrumb`,
    name: lastCrumbName ? `${lastCrumbName} Breadcrumb` : "Breadcrumb",
    itemListElement: safeCrumbs.map((crumb, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: crumb.name,
      item: toAbsoluteUrl(crumb.url || crumb.item || "/"),
    })),
  };
}

/**
 * Builds a FAQPage node from visible FAQ items.
 */
export function buildFaqNode(
  faqItems = [],
  pageUrl,
  { standalone = false, seo, inLanguage } = {}
) {
  const validFaqs = (Array.isArray(faqItems) ? faqItems : []).filter(
    (item) =>
      (item?.question || item?.title || item?.name) &&
      (item?.answer || item?.desc || item?.description || item?.text || item?.acceptedAnswer?.text)
  );
  if (!validFaqs.length) return null;

  const normalizedPageUrl = toAbsoluteUrl(pageUrl);
  const base = {
    "@type": "FAQPage",
    "@id": standalone ? `${normalizedPageUrl}#webpage` : `${normalizedPageUrl}#faq`,
    mainEntity: validFaqs.map((item) => {
      const rawAnswer =
        item.answer || item.desc || item.description || item.text || item.acceptedAnswer?.text;
      const answerText = Array.isArray(rawAnswer)
        ? rawAnswer.join(", ")
        : String(rawAnswer);
      return {
        "@type": "Question",
        name: String(item.question || item.title || item.name).trim(),
        acceptedAnswer: {
          "@type": "Answer",
          text: answerText.trim(),
        },
      };
    }),
  };

  if (standalone) {
    return {
      ...base,
      url: normalizedPageUrl,
      name: seo?.title || "FAQs | FAJ Technical Services L.L.C",
      description: seo?.description || "",
      isPartOf: { "@id": WEBSITE_ID },
      about: { "@id": ORG_ID },
      breadcrumb: { "@id": `${normalizedPageUrl}#breadcrumb` },
      inLanguage: "en",
    };
  }

  return {
    ...base,
    ...(inLanguage ? { inLanguage } : {}),
    isPartOf: { "@id": `${normalizedPageUrl}#webpage` },
  };
}

/**
 * Builds a VideoObject node when a page embeds a video.
 */
export function buildVideoNode(video, pageUrl) {
  if (!video?.embedUrl && !video?.url) return null;
  const normalizedPageUrl = toAbsoluteUrl(pageUrl);
  return {
    "@type": "VideoObject",
    "@id": `${normalizedPageUrl}#video`,
    name: video.name || video.title || "",
    description: video.description || "",
    thumbnailUrl: video.thumbnailUrl || "",
    uploadDate: video.uploadDate || "",
    embedUrl: video.embedUrl || video.url,
    isPartOf: { "@id": `${normalizedPageUrl}#webpage` },
  };
}

function buildOffersFromPricing(pricingItems = []) {
  return (Array.isArray(pricingItems) ? pricingItems : [])
    .map((item) => {
      const minPrice = extractNumericPrice(item?.price);
      if (minPrice === null) return null;
      const warrantyDays =
        item?.warrantyDays ||
        extractWarrantyDays(`${item?.badge || ""} ${item?.title || ""} ${item?.description || ""}`);
      const offer = {
        "@type": "Offer",
        name: item.title || "Service",
        priceCurrency: "AED",
        priceSpecification: {
          "@type": "PriceSpecification",
          minPrice,
          priceCurrency: "AED",
        },
      };
      if (warrantyDays) {
        offer.warranty = {
          "@type": "WarrantyPromise",
          durationOfWarranty: {
            "@type": "QuantitativeValue",
            value: Number(warrantyDays),
            unitCode: "DAY",
          },
        };
      }
      return offer;
    })
    .filter(Boolean);
}

/**
 * Services Hub (/services/)
 */
export function buildServicesHubSchema({ seo, services = [] }) {
  const pageUrl = toAbsoluteUrl(seo?.url || "/services/");
  const breadcrumbs =
    Array.isArray(seo?.breadcrumbs) && seo.breadcrumbs.length > 0
      ? seo.breadcrumbs
      : [
          { name: "Home", url: `${SITE_ORIGIN}/` },
          { name: "Services", url: pageUrl },
        ];

  const validServices = (Array.isArray(services) ? services : []).filter(
    (item) => item?.title && item?.btnLink
  );

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        "@id": `${pageUrl}#webpage`,
        url: pageUrl,
        name: seo?.title || "Services | FAJ Technical Services L.L.C",
        description: seo?.description || "",
        isPartOf: { "@id": WEBSITE_ID },
        about: { "@id": ORG_ID },
        breadcrumb: { "@id": `${pageUrl}#breadcrumb` },
        mainEntity: { "@id": `${pageUrl}#catalog` },
        inLanguage: "en",
      },
      buildBreadcrumbNode(breadcrumbs, pageUrl),
      {
        "@type": "OfferCatalog",
        "@id": `${pageUrl}#catalog`,
        name: "FAJ repair and maintenance services in Dubai",
        itemListElement: validServices.map((item) => {
          const itemUrl = toAbsoluteUrl(item.btnLink);
          return {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              "@id": `${itemUrl}#service`,
              name: item.title,
              url: itemUrl,
              provider: { "@id": ORG_ID },
            },
          };
        }),
      },
    ],
  };
}

/**
 * Service Line Hub (8 pages)
 */
export function buildServiceLineHubSchema({ seo, service = {}, subServices = [], faqs = [] }) {
  const pageUrl = toAbsoluteUrl(seo?.url);
  const graph = [
    {
      "@type": "WebPage",
      "@id": `${pageUrl}#webpage`,
      url: pageUrl,
      name: seo?.title || service.name || "",
      description: seo?.description || service.description || "",
      isPartOf: { "@id": WEBSITE_ID },
      breadcrumb: { "@id": `${pageUrl}#breadcrumb` },
      mainEntity: { "@id": `${pageUrl}#service` },
      inLanguage: "en",
    },
    buildBreadcrumbNode(seo?.breadcrumbs, pageUrl),
    {
      "@type": "Service",
      "@id": `${pageUrl}#service`,
      name: service.name || seo?.title || "",
      serviceType: service.serviceType || service.name || "",
      ...(service.category ? { category: service.category } : {}),
      description: service.description || seo?.description || "",
      url: pageUrl,
      provider: { "@id": ORG_ID },
      areaServed: { "@type": "City", name: "Dubai", sameAs: "https://en.wikipedia.org/wiki/Dubai" },
      providerMobility: "dynamic",
      ...(subServices.length
        ? {
            hasOfferCatalog: {
              "@type": "OfferCatalog",
              name: service.catalogName || service.name || "Services",
              itemListElement: subServices.map((sub) => {
                const subUrl = toAbsoluteUrl(sub.url || sub.btnLink);
                return {
                  "@type": "Offer",
                  itemOffered: {
                    "@type": "Service",
                    "@id": `${subUrl}#service`,
                    name: sub.name || sub.title,
                    url: subUrl,
                  },
                };
              }),
            },
          }
        : {}),
    },
  ];

  const faqNode = buildFaqNode(faqs, pageUrl);
  if (faqNode) graph.push(faqNode);

  return { "@context": "https://schema.org", "@graph": graph };
}

/**
 * Sub-Service Page (27+ pages)
 */
export function buildSubServiceSchema({
  seo,
  service = {},
  parentServiceUrl,
  catalogItems = [],
  pricingItems = [],
  faqs = [],
  video,
  areas = [],
  brands = [],
  inLanguage = "en",
}) {
  const pageUrl = toAbsoluteUrl(seo?.url);
  const offers = buildOffersFromPricing(pricingItems);

  const serviceNode = {
    "@type": "Service",
    "@id": `${pageUrl}#service`,
    name: service.name || seo?.title || "",
    serviceType: service.serviceType || service.name || "",
    ...(parentServiceUrl
      ? {
          category: { "@id": `${toAbsoluteUrl(parentServiceUrl)}#service` },
          isRelatedTo: { "@id": `${toAbsoluteUrl(parentServiceUrl)}#service` },
        }
      : service.category
        ? { category: service.category }
        : {}),
    description: service.description || seo?.description || "",
    url: pageUrl,
    provider: { "@id": ORG_ID },
    areaServed:
      Array.isArray(areas) && areas.length > 0
        ? areas.map((area) => ({
            "@type": "Place",
            name: area.name,
            ...(area.url ? { "@id": `${toAbsoluteUrl(area.url)}#place`, url: toAbsoluteUrl(area.url) } : {}),
            containedInPlace: {
              "@type": "City",
              name: "Dubai",
              sameAs: "https://en.wikipedia.org/wiki/Dubai",
            },
          }))
        : { "@type": "City", name: "Dubai", sameAs: "https://en.wikipedia.org/wiki/Dubai" },
    ...(Array.isArray(brands) && brands.length > 0
      ? {
          brand: brands.map((b) => ({
            "@type": "Brand",
            name: typeof b === "string" ? b : b.name,
            ...(b?.url ? { "@id": `${toAbsoluteUrl(b.url)}#brand`, url: toAbsoluteUrl(b.url) } : {}),
          })),
        }
      : {}),
    providerMobility: "dynamic",
    availableChannel: {
      "@type": "ServiceChannel",
      serviceUrl: `${SITE_ORIGIN}/contact-us/`,
      servicePhone: { "@type": "ContactPoint", telephone: "+971 4 330 0002", contactType: "bookings" },
    },
    ...(catalogItems.length
      ? {
          hasOfferCatalog: {
            "@type": "OfferCatalog",
            name: service.catalogName || service.name || "Services",
            itemListElement: catalogItems.map((item) => ({
              "@type": "Offer",
              itemOffered: {
                "@type": "Service",
                name: typeof item === "string" ? item : item.name || item.title,
                ...(item?.url
                  ? { "@id": `${toAbsoluteUrl(item.url)}#service`, url: toAbsoluteUrl(item.url) }
                  : {}),
              },
            })),
          },
        }
      : {}),
    ...(offers.length ? { offers } : {}),
  };

  const graph = [
    {
      "@type": "WebPage",
      "@id": `${pageUrl}#webpage`,
      url: pageUrl,
      name: seo?.title || "",
      description: seo?.description || "",
      isPartOf: { "@id": WEBSITE_ID },
      breadcrumb: { "@id": `${pageUrl}#breadcrumb` },
      mainEntity: { "@id": `${pageUrl}#service` },
      inLanguage,
    },
    buildBreadcrumbNode(seo?.breadcrumbs, pageUrl),
    serviceNode,
  ];

  const faqNode = buildFaqNode(faqs, pageUrl, { inLanguage });
  if (faqNode) graph.push(faqNode);

  const videoNode = buildVideoNode(video, pageUrl);
  if (videoNode) graph.push(videoNode);

  return { "@context": "https://schema.org", "@graph": graph };
}

/**
 * Coverage-Area Hub (2 pages)
 */
export function buildCoverageAreaHubSchema({ seo, areas = [], faqs = [] }) {
  const pageUrl = toAbsoluteUrl(seo?.url);
  const validAreas = (Array.isArray(areas) ? areas : []).filter((a) => a?.name && a?.url);

  const graph = [
    {
      "@type": "CollectionPage",
      "@id": `${pageUrl}#webpage`,
      url: pageUrl,
      name: seo?.title || "",
      description: seo?.description || "",
      isPartOf: { "@id": WEBSITE_ID },
      about: { "@id": ORG_ID },
      breadcrumb: { "@id": `${pageUrl}#breadcrumb` },
      mainEntity: { "@id": `${pageUrl}#areas` },
      inLanguage: "en",
    },
    buildBreadcrumbNode(seo?.breadcrumbs, pageUrl),
    {
      "@type": "ItemList",
      "@id": `${pageUrl}#areas`,
      name: seo?.listName || "Dubai areas covered by FAJ",
      numberOfItems: validAreas.length,
      itemListElement: validAreas.map((area, index) => {
        const areaUrl = toAbsoluteUrl(area.url);
        return {
          "@type": "ListItem",
          position: index + 1,
          item: {
            "@type": "Service",
            "@id": `${areaUrl}#service`,
            name: area.serviceName || area.name,
            url: areaUrl,
            provider: { "@id": ORG_ID },
          },
        };
      }),
    },
  ];


  const faqNode = buildFaqNode(faqs, pageUrl);
  if (faqNode) graph.push(faqNode);

  return { "@context": "https://schema.org", "@graph": graph };
}

/**
 * Area / Location Page (206+ pages)
 */
export function buildAreaPageSchema({
  seo,
  area = {},
  service = {},
  parentServiceUrl,
  catalogItems = [],
  pricingItems = [],
  faqs = [],
}) {
  const pageUrl = toAbsoluteUrl(seo?.url);
  const offers = buildOffersFromPricing(pricingItems);

  const graph = [
    {
      "@type": "WebPage",
      "@id": `${pageUrl}#webpage`,
      url: pageUrl,
      name: seo?.title || "",
      description: seo?.description || "",
      isPartOf: { "@id": WEBSITE_ID },
      breadcrumb: { "@id": `${pageUrl}#breadcrumb` },
      mainEntity: { "@id": `${pageUrl}#service` },
      inLanguage: "en",
    },
    buildBreadcrumbNode(seo?.breadcrumbs, pageUrl),
    {
      "@type": "Service",
      "@id": `${pageUrl}#service`,
      name: service.name || seo?.title || "",
      serviceType: service.serviceType || "",
      description: service.description || seo?.description || "",
      url: pageUrl,
      provider: { "@id": ORG_ID },
      ...(parentServiceUrl
        ? { isRelatedTo: { "@id": `${toAbsoluteUrl(parentServiceUrl)}#service` } }
        : {}),
      areaServed: {
        "@type": "Place",
        name: area.name || "Dubai",
        ...(area.wikipediaUrl ? { sameAs: area.wikipediaUrl } : {}),
        containedInPlace: {
          "@type": "City",
          name: area.city || "Dubai",
          sameAs: "https://en.wikipedia.org/wiki/Dubai",
        },
      },
      providerMobility: "dynamic",
      ...(catalogItems.length
        ? {
            hasOfferCatalog: {
              "@type": "OfferCatalog",
              name: service.catalogName || `Services in ${area.name || "Dubai"}`,
              itemListElement: catalogItems.map((name) => ({
                "@type": "Offer",
                itemOffered: { "@type": "Service", name },
              })),
            },
          }
        : {}),
      ...(offers.length ? { offers } : {}),
    },
  ];


  const faqNode = buildFaqNode(faqs, pageUrl);
  if (faqNode) graph.push(faqNode);

  return { "@context": "https://schema.org", "@graph": graph };
}

/**
 * Brand Hub (3 pages)
 */
export function buildBrandHubSchema({ seo, brands = [], faqs = [] }) {
  const pageUrl = toAbsoluteUrl(seo?.url);
  const validBrands = (Array.isArray(brands) ? brands : []).filter((b) => b?.name && b?.url);

  const graph = [
    {
      "@type": "CollectionPage",
      "@id": `${pageUrl}#webpage`,
      url: pageUrl,
      name: seo?.title || "",
      description: seo?.description || "",
      isPartOf: { "@id": WEBSITE_ID },
      about: { "@id": ORG_ID },
      breadcrumb: { "@id": `${pageUrl}#breadcrumb` },
      mainEntity: { "@id": `${pageUrl}#brands` },
      inLanguage: "en",
    },
    buildBreadcrumbNode(seo?.breadcrumbs, pageUrl),
    {
      "@type": "ItemList",
      "@id": `${pageUrl}#brands`,
      name: seo?.listName || "Brands serviced by FAJ in Dubai",
      numberOfItems: validBrands.length,
      itemListElement: validBrands.map((brand, index) => {
        const brandPageUrl = toAbsoluteUrl(brand.url);
        return {
          "@type": "ListItem",
          position: index + 1,
          item: {
            "@type": "Brand",
            "@id": `${brandPageUrl}#brand`,
            name: brand.name,
            url: brandPageUrl,
          },
        };
      }),
    },
  ];


  const faqNode = buildFaqNode(faqs, pageUrl);
  if (faqNode) graph.push(faqNode);

  return { "@context": "https://schema.org", "@graph": graph };
}

/**
 * Brand Page (79+ pages)
 */
export function buildBrandPageSchema({
  seo,
  brand = {},
  service = {},
  parentServiceUrl,
  catalogItems = [],
  pricingItems = [],
  faqs = [],
}) {
  const pageUrl = toAbsoluteUrl(seo?.url);
  const brandId = `${pageUrl}#brand`;
  const offers = buildOffersFromPricing(pricingItems);

  const graph = [
    {
      "@type": "WebPage",
      "@id": `${pageUrl}#webpage`,
      url: pageUrl,
      name: seo?.title || "",
      description: seo?.description || "",
      isPartOf: { "@id": WEBSITE_ID },
      breadcrumb: { "@id": `${pageUrl}#breadcrumb` },
      mainEntity: { "@id": `${pageUrl}#service` },
      about: { "@id": brandId },
      inLanguage: "en",
    },
    buildBreadcrumbNode(seo?.breadcrumbs, pageUrl),
    {
      "@type": "Brand",
      "@id": brandId,
      name: brand.name || "",
      ...(brand.officialUrl ? { url: brand.officialUrl } : {}),
      ...(brand.wikipediaUrl ? { sameAs: brand.wikipediaUrl } : {}),
    },
    {
      "@type": "Service",
      "@id": `${pageUrl}#service`,
      name: service.name || `${brand.name} Repair and Maintenance in Dubai`,
      serviceType: service.serviceType || "",
      description: service.description || seo?.description || "",
      disambiguatingDescription:
        service.disambiguatingDescription ||
        `Independent repair and maintenance of ${brand.name} appliances by FAJ Technical Services L.L.C. FAJ is not an authorised ${brand.name} service centre.`,
      url: pageUrl,
      brand: { "@id": brandId },
      provider: { "@id": ORG_ID },
      ...(parentServiceUrl
        ? { isRelatedTo: { "@id": `${toAbsoluteUrl(parentServiceUrl)}#service` } }
        : {}),
      areaServed: { "@type": "City", name: "Dubai", sameAs: "https://en.wikipedia.org/wiki/Dubai" },
      providerMobility: "dynamic",
      ...(catalogItems.length
        ? {
            hasOfferCatalog: {
              "@type": "OfferCatalog",
              name: service.catalogName || `${brand.name} services in Dubai`,
              itemListElement: catalogItems.map((name) => ({
                "@type": "Offer",
                itemOffered: { "@type": "Service", name },
              })),
            },
          }
        : {}),
      ...(offers.length ? { offers } : {}),
    },
  ];


  const faqNode = buildFaqNode(faqs, pageUrl);
  if (faqNode) graph.push(faqNode);

  return { "@context": "https://schema.org", "@graph": graph };
}

/**
 * Standalone FAQ Page (/faqs/)
 */
export function buildStandaloneFaqPageSchema({ seo, faqs = [] }) {
  const pageUrl = toAbsoluteUrl(seo?.url || "/faqs/");
  const faqNode = buildFaqNode(faqs, pageUrl, { standalone: true, seo });
  return {
    "@context": "https://schema.org",
    "@graph": [
      ...(faqNode ? [faqNode] : []),
      buildBreadcrumbNode(seo?.breadcrumbs, pageUrl),
    ],
  };
}

/**
 * Contact Page (/contact-us/)
 */
export function buildContactPageSchema({ seo, faqs = [] }) {
  const pageUrl = toAbsoluteUrl(seo?.url || "/contact-us/");
  const graph = [
    {
      "@type": "ContactPage",
      "@id": `${pageUrl}#webpage`,
      url: pageUrl,
      name: seo?.title || "",
      description: seo?.description || "",
      isPartOf: { "@id": WEBSITE_ID },
      about: { "@id": ORG_ID },
      breadcrumb: { "@id": `${pageUrl}#breadcrumb` },
      inLanguage: "en",
    },
    buildBreadcrumbNode(seo?.breadcrumbs, pageUrl),
  ];


  const faqNode = buildFaqNode(faqs, pageUrl);
  if (faqNode) graph.push(faqNode);

  return { "@context": "https://schema.org", "@graph": graph };
}

/**
 * About Page (/about-us/)
 */
export function buildAboutPageSchema({ seo }) {
  const pageUrl = toAbsoluteUrl(seo?.url || "/about-us/");
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "AboutPage",
        "@id": `${pageUrl}#webpage`,
        url: pageUrl,
        name: seo?.title || "",
        description: seo?.description || "",
        isPartOf: { "@id": WEBSITE_ID },
        mainEntity: { "@id": ORG_ID },
        breadcrumb: { "@id": `${pageUrl}#breadcrumb` },
        inLanguage: "en",
      },
      buildBreadcrumbNode(seo?.breadcrumbs, pageUrl),
    ],
  };
}

const MONTH_MAP = {
  jan: "01",
  feb: "02",
  mar: "03",
  apr: "04",
  may: "05",
  jun: "06",
  jul: "07",
  aug: "08",
  sep: "09",
  oct: "10",
  nov: "11",
  dec: "12",
};

/**
 * Resolves a day+month blog date (e.g. "2 Mar") into an ISO YYYY-MM-DD string
 * using chronological month rollovers across 2023-2026 in blog.json.
 */
export function resolveBlogIsoDate(post, allPosts = []) {
  if (!post?.date) return undefined;
  if (/^\d{4}-\d{2}-\d{2}$/.test(String(post.date).trim())) {
    return String(post.date).trim();
  }

  const parseDayMonth = (dateStr) => {
    const parts = String(dateStr || "").trim().split(/\s+/);
    if (parts.length < 2) return null;
    const day = Number(parts[0]);
    const monthKey = parts[1].toLowerCase().slice(0, 3);
    const month = MONTH_MAP[monthKey];
    if (!Number.isFinite(day) || !month) return null;
    return { day: String(day).padStart(2, "0"), month, monthNum: Number(month) };
  };

  const targetIdx = Array.isArray(allPosts)
    ? allPosts.findIndex((p) => p?.slug === post.slug)
    : -1;

  if (targetIdx === -1) return undefined;

  let year = 2023;
  let prevMonth = 0;
  for (let i = 0; i <= targetIdx; i += 1) {
    const dm = parseDayMonth(allPosts[i]?.date);
    if (!dm) continue;
    if (prevMonth > 0 && dm.monthNum < prevMonth) {
      year = Math.min(2026, year + 1);
    }
    prevMonth = dm.monthNum;
  }

  const dm = parseDayMonth(post.date);
  return dm ? `${year}-${dm.month}-${dm.day}` : undefined;
}

/**
 * Blog Post (80 pages)
 */
export function buildBlogPostSchema({ seo, post = {}, faqs = [], video }) {
  const pageUrl = toAbsoluteUrl(seo?.url || post.url);
  const graph = [
    {
      "@type": "WebPage",
      "@id": `${pageUrl}#webpage`,
      url: pageUrl,
      name: post.title || seo?.title || "",
      description: post.description || seo?.description || "",
      isPartOf: { "@id": WEBSITE_ID },
      breadcrumb: { "@id": `${pageUrl}#breadcrumb` },
      mainEntity: { "@id": `${pageUrl}#article` },
      inLanguage: "en",
    },
    buildBreadcrumbNode(seo?.breadcrumbs, pageUrl),
    {
      "@type": "BlogPosting",
      "@id": `${pageUrl}#article`,
      headline: post.title || seo?.title || "",
      description: post.description || seo?.description || "",
      url: pageUrl,
      mainEntityOfPage: { "@id": `${pageUrl}#webpage` },
      ...(post.image || seo?.image ? { image: post.image || seo.image } : {}),
      ...(post.datePublished ? { datePublished: post.datePublished } : {}),
      ...(post.dateModified || post.datePublished
        ? { dateModified: post.dateModified || post.datePublished }
        : {}),
      author: post.authorName ? { "@type": "Person", name: post.authorName } : { "@id": ORG_ID },
      publisher: { "@id": ORG_ID },
      inLanguage: "en",
    },
  ];


  const faqNode = buildFaqNode(faqs, pageUrl);
  if (faqNode) graph.push(faqNode);

  const videoNode = buildVideoNode(video, pageUrl);
  if (videoNode) graph.push(videoNode);

  return { "@context": "https://schema.org", "@graph": graph };
}

/**
 * Simple Page (Testimonials, Blog List, etc.)
 */
export function buildSimplePageSchema({ seo, pageType = "WebPage" }) {
  const pageUrl = toAbsoluteUrl(seo?.url);
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": pageType,
        "@id": `${pageUrl}#webpage`,
        url: pageUrl,
        name: seo?.title || "",
        description: seo?.description || "",
        isPartOf: { "@id": WEBSITE_ID },
        about: { "@id": ORG_ID },
        breadcrumb: { "@id": `${pageUrl}#breadcrumb` },
        inLanguage: "en",
      },
      buildBreadcrumbNode(seo?.breadcrumbs, pageUrl),
    ],
  };
}

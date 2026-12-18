import {
  buildAreaPageSchema,
  buildBrandPageSchema,
  buildSubServiceSchema,
  toAbsoluteUrl,
} from "./schemaBuilders";

export function formatAnswerText(ans) {
  if (!ans) return "";
  if (typeof ans === "string") {
    return ans
      .replace(/\\r\\n/g, "\n")
      .replace(/\\n/g, "\n")
      .replace(/<[^>]*>/g, "")
      .trim();
  }
  if (Array.isArray(ans)) {
    return ans
      .map((block) => {
        if (typeof block === "string") return block;
        if (block?.type === "bullets" && Array.isArray(block.items)) {
          return block.items.join(", ");
        }
        if (block?.type === "numbered" && Array.isArray(block.items)) {
          return block.items.map((it, i) => `${i + 1}. ${it}`).join(" ");
        }
        return block?.text || "";
      })
      .filter(Boolean)
      .join("\n");
  }
  if (typeof ans === "object") {
    if (ans.type === "bullets" && Array.isArray(ans.items)) {
      return ans.items.join(", ");
    }
    if (ans.type === "numbered" && Array.isArray(ans.items)) {
      return ans.items.map((it, i) => `${i + 1}. ${it}`).join(" ");
    }
    return ans.text || "";
  }
  return String(ans);
}

export default function buildPageStructuredData({
  seo,
  contact,
  faqItems = [],
  pricingItems = [],
  video,
}) {
  if (!seo) return null;

  const pageUrl = toAbsoluteUrl(seo.url || seo.canonical || "/");
  const normalizedFaqs = (Array.isArray(faqItems) ? faqItems : [])
    .map((item) => ({
      question: item?.question || item?.title || item?.name,
      answer: formatAnswerText(item?.answer || item?.desc || item?.description || item?.text),
    }))
    .filter((item) => item.question && item.answer);

  const serviceType = Array.isArray(seo.serviceType)
    ? seo.serviceType.join(", ")
    : seo.serviceType || "";

  const baseService = {
    name: seo.businessName || seo.title,
    serviceType,
    description: seo.description,
  };

  if (seo.brand) {
    return buildBrandPageSchema({
      seo: { ...seo, url: pageUrl },
      brand: typeof seo.brand === "string" ? { name: seo.brand } : seo.brand,
      service: baseService,
      parentServiceUrl: seo.parentServiceUrl,
      catalogItems: seo.catalogItems || [],
      pricingItems,
      faqs: normalizedFaqs,
    });
  }

  if (seo.area) {
    return buildAreaPageSchema({
      seo: { ...seo, url: pageUrl },
      area: typeof seo.area === "string" ? { name: seo.area } : seo.area,
      service: baseService,
      parentServiceUrl: seo.parentServiceUrl,
      catalogItems: seo.catalogItems || [],
      pricingItems,
      faqs: normalizedFaqs,
    });
  }

  return buildSubServiceSchema({
    seo: { ...seo, url: pageUrl },
    service: baseService,
    parentServiceUrl: seo.parentServiceUrl,
    catalogItems: seo.catalogItems || [],
    pricingItems,
    faqs: normalizedFaqs,
    video,
  });
}

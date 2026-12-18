import React, { memo } from "react";
import { Helmet } from "react-helmet-async";

import Breadcrumb from "../Components/Common/BreadCumbServ";
import ServicesHeroBanner from "../Components/ServicesGrid/ServicesHeroBanner";
import ServicesGrid from "../Components/ServicesGrid/ServicesGrid";
import servicesPageData from "../data/servicesPageData";
import CalloutSection from "../Components/CalloutSection/CalloutSection";
import { calloutSectionData } from "../Components/CalloutSection/calloutSectionData";
import { buildServicesHubSchema } from "../utils/schemaBuilders";
import { SERVICE_LINES } from "../data/serviceHierarchy";

function ServicesPage({
  titleSeo = servicesPageData.seo.title,
  description = servicesPageData.seo.description,
  Author = servicesPageData.seo.author,
  Keyword = servicesPageData.seo.keywords,
  URL = servicesPageData.seo.url,
  Image = servicesPageData.seo.image,
}) {
  const metaTitle = String(titleSeo);
  const metaDescription = String(description);
  const metaAuthor = String(Author);
  const metaKeywords = String(Keyword);
  const metaUrl = String(URL);
  const metaImage = String(Image);

  const schema = buildServicesHubSchema({
    seo: {
      ...servicesPageData.seo,
      title: metaTitle,
      description: metaDescription,
      url: metaUrl,
    },
    services: SERVICE_LINES.map((line) => ({
      title: line.name,
      btnLink: line.path,
    })),
  });

  const hasStaticRouteSchema =
    typeof document !== "undefined" &&
    Boolean(document.querySelector('script[data-route-schema="/services/"]'));

  return (
    <>
      <Helmet>
        <title>{metaTitle}</title>
        <meta name="description" content={metaDescription} />
        <meta name="keywords" content={metaKeywords} />
        <meta name="author" content={metaAuthor} />
        <meta name="robots" content="index, follow" />
        <link rel="canonical" href={metaUrl} />
        <meta property="og:type" content="website" />
        <meta property="og:locale" content="en_US" />
        <meta property="og:title" content={metaTitle} />
        <meta property="og:description" content={metaDescription} />
        <meta property="og:url" content={metaUrl} />
        <meta property="og:image" content={metaImage} />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:site" content="@FAJTechnical" />
        <meta name="twitter:title" content={metaTitle} />
        <meta name="twitter:description" content={metaDescription} />
        <meta name="twitter:image" content={metaImage} />
        {!hasStaticRouteSchema && (
          <script type="application/ld+json" data-route-schema="/services/">
            {JSON.stringify(schema)}
          </script>
        )}
      </Helmet>

      <main className="services-hub-page">
        {/* Figma Hero Banner */}
        <ServicesHeroBanner
          title={servicesPageData.hero.title}
          bgImage={servicesPageData.hero.bgImage}
          mobileBgImage={servicesPageData.hero.mobileBgImage}
        />

        {/* Breadcrumb Navigation */}
        <Breadcrumb />

        {/* 15 Service Cards Directory Grid */}
        <ServicesGrid
          intro={servicesPageData.intro}
          services={servicesPageData.services}
        />

        {/* Bottom Callout Section */}
        <CalloutSection {...calloutSectionData} />
      </main>
    </>
  );
}

export default memo(ServicesPage);

import { Helmet } from "react-helmet-async";
import Blog1 from "../Components/Blog/Blog1";
import Breadcrumb from "../Components/Common/BreadCumb";
import PageHero from "../Components/PageHero/PageHero";
import { buildSimplePageSchema } from "../utils/schemaBuilders";

const BLOG_PAGE_SEO = {
  title: "Blog & Updates | Appliance & HVAC Maintenance Guides | FAJ Dubai",
  description:
    "Read expert maintenance guides, repair tips, and industry updates from FAJ Technical Services L.L.C in Dubai.",
  url: "https://www.fajservices.ae/blogs/",
  breadcrumbs: [
    { name: "Home", url: "https://www.fajservices.ae/" },
    { name: "Blog", url: "https://www.fajservices.ae/blogs/" },
  ],
};

const BlogPage = () => {
  const hasStaticRouteSchema =
    typeof document !== "undefined" &&
    Boolean(document.querySelector('script[data-route-schema="/blogs/"]'));
  const blogListSchema = buildSimplePageSchema({
    seo: BLOG_PAGE_SEO,
    pageType: "CollectionPage",
  });

  return (
    <main>
      <Helmet>
        <title>{BLOG_PAGE_SEO.title}</title>
        <meta name="description" content={BLOG_PAGE_SEO.description} />
        <meta name="robots" content="index, follow" />
        <link rel="canonical" href={BLOG_PAGE_SEO.url} />
        <meta property="og:type" content="website" />
        <meta property="og:title" content={BLOG_PAGE_SEO.title} />
        <meta property="og:description" content={BLOG_PAGE_SEO.description} />
        <meta property="og:url" content={BLOG_PAGE_SEO.url} />
        {!hasStaticRouteSchema && (
          <script type="application/ld+json" data-route-schema="/blogs/">
            {JSON.stringify(blogListSchema)}
          </script>
        )}
      </Helmet>

      <PageHero
        eyebrow="Latest News"
        title="Blog & Updates"
        minHeight="clamp(300px, 31vw, 400px)"
        backgroundImage={{
          src: "/img/blog/blog-hero-top.webp",
          alt: "",
          width: 1920,
          height: 700,
        }}
        overlay={0.85}
      />

      <Breadcrumb />
      <Blog1 />
    </main>
  );
};

export default BlogPage;

import { memo } from "react";
import { Helmet } from "react-helmet-async";

import HomeHero from "../Components/Hero/HomeHero";
import AboutCompany from "../Components/AboutCompany/AboutCompany";
import PremiumServices from "../Components/PremiumServices/PremiumServices";
import ServiceContractCard from "../Components/ServiceContractCard/ServiceContractCard";
import {
	annualMaintenanceData,
	refrigerationServicesData,
	kitchenEquipmentData,
	coffeeMachinesData,
} from "../Components/ServiceContractCard/serviceContractsData";
import CorePrinciples from "../Components/CorePrinciples/CorePrinciples";
import { homeCorePrinciplesData } from "../data/corePrinciplesData";
import TradingSection from "../Components/TradingSection/TradingSection";
import { tradingSectionData } from "../Components/TradingSection/tradingSectionData";
import NewsUpdates from "../Components/NewsUpdates/NewsUpdates";
import { newsUpdatesData } from "../Components/NewsUpdates/newsUpdatesData";
import ClientTestimonials from "../Components/ClientTestimonials/ClientTestimonials";
import { clientTestimonialsData } from "../Components/ClientTestimonials/clientTestimonialsData";
import CalloutSection from "../Components/CalloutSection/CalloutSection";
import { calloutSectionData } from "../Components/CalloutSection/calloutSectionData";

const DEFAULT_SEO = {
	title:
		"FAJ | Installation, Repair and Maintenance Company in Dubai",
	description:
		"FAJ Established in 2010, / with experts Air Conditioner, Refrigeration, Kitchen Equipment, Appliances installation, Repair & Maintenance Services in Dubai.",
	author: "FAJ Technical Services L.L.C",
	keywords:
		"AC repair Dubai, AC service Dubai, washing machine repair, refrigerator repair, freezer repair, appliance repair Dubai, appliance maintenance, appliance installation",
	url: "https://www.fajservices.ae/",
};

const schemaData = {
	"@context": "https://schema.org",
	"@graph": [
		{
			"@type": "WebPage",
			"@id": "https://www.fajservices.ae/#webpage",
			"url": "https://www.fajservices.ae/",
			"name": "FAJ | Installation, Repair and Maintenance Company in Dubai",
			"description":
				"FAJ, established in 2010, with experts in air conditioner, refrigeration, kitchen equipment and appliance installation, repair and maintenance services in Dubai.",
			"isPartOf": { "@id": "https://www.fajservices.ae/#website" },
			"about": { "@id": "https://www.fajservices.ae/#organization" },
			"primaryImageOfPage": {
				"@type": "ImageObject",
				"url": "https://imagedelivery.net/7jVKF8FS0aEmjeSSRZqLyA/new-homepage-design-images/hero-image-desktop/full",
			},
			"inLanguage": "en",
		},
	],
};

const Home = ({
	titleSeo = DEFAULT_SEO.title,
	description = DEFAULT_SEO.description,
	Author = DEFAULT_SEO.author,
	Keyword = DEFAULT_SEO.keywords,
	URL = DEFAULT_SEO.url,
}) => {
	const canonicalUrl = URL.replace(/\/?$/, "/");

	return (
		<>
			<Helmet>
				<title>{titleSeo}</title>

				<meta
					name="description"
					content={description}
				/>

				<meta
					name="keywords"
					content={Keyword}
				/>

				<meta
					name="author"
					content={Author}
				/>

				<meta
					name="robots"
					content="index, follow"
				/>

				<link
					rel="canonical"
					href={canonicalUrl}
				/>

				<link
					rel="alternate"
					hrefLang="en"
					href={canonicalUrl}
				/>

				<link
					rel="alternate"
					hrefLang="x-default"
					href={canonicalUrl}
				/>

				<link
					rel="preload"
					as="image"
					href="https://imagedelivery.net/7jVKF8FS0aEmjeSSRZqLyA/new-homepage-design-images/hero-image-desktop/full"
					fetchPriority="high"
				/>

				<meta
					property="og:type"
					content="website"
				/>

				<meta
					property="og:locale"
					content="en_US"
				/>

				<meta
					property="og:title"
					content={titleSeo}
				/>

				<meta
					property="og:description"
					content={description}
				/>

				<meta
					property="og:url"
					content={canonicalUrl}
				/>

				<meta
					property="og:image"
					content="https://imagedelivery.net/7jVKF8FS0aEmjeSSRZqLyA/new-homepage-design-images/hero-image-desktop/full"
				/>

				<meta
					name="twitter:card"
					content="summary_large_image"
				/>

				<meta
					name="twitter:site"
					content="@FAJTechnical"
				/>

				<meta
					name="twitter:title"
					content={titleSeo}
				/>

				<meta
					name="twitter:description"
					content={description}
				/>

				<meta
					name="twitter:image"
					content="https://imagedelivery.net/7jVKF8FS0aEmjeSSRZqLyA/new-homepage-design-images/hero-image-desktop/full"
				/>

				<script type="application/ld+json">
					{JSON.stringify(schemaData)}
				</script>
			</Helmet>

			<main className="homepage">
				<HomeHero />

				<AboutCompany
					eyebrow="About Our Company"
					title="Speedy Services."
					highlightedTitle="Quality Results."
					description="FAJ Technical Services L.L.C has delivered trusted repair, maintenance, and installation solutions across Dubai since 2010. Our experienced technicians provide dependable support for homes and commercial properties."
					imageSrc="/img/home-speedy-services.webp"
					imageAlt="FAJ Technical Services maintenance team serving residential and commercial properties in Dubai"
					imageWidth={1200}
					imageHeight={1500}
					imagePosition="center center"
					experienceValue="16+"
					experienceTitle="Years"
					experienceLabel="Experience"
					ctaLabel="Discover More"
					ctaTo="/who-we-are/"
				/>

				<PremiumServices />

				<ServiceContractCard
					{...annualMaintenanceData}
					contentWidth={55}
				/>

				<ServiceContractCard
					{...refrigerationServicesData}
					contentWidth={55}
				/>

				<ServiceContractCard
					{...kitchenEquipmentData}
					contentWidth={55}
				/>

				<ServiceContractCard
					{...coffeeMachinesData}
					contentWidth={55}
				/>

				<CorePrinciples {...homeCorePrinciplesData} />

				<TradingSection
					{...tradingSectionData}
				/>

				<NewsUpdates
					{...newsUpdatesData}
				/>

				<ClientTestimonials
					{...clientTestimonialsData}
				/>

				<CalloutSection
					{...calloutSectionData}
				/>
			</main>
		</>
	);
};

export default memo(Home);
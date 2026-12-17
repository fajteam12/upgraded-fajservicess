import { lazy, Suspense } from "react";
import BreadCumb from "../../Components/Common/BreadCumb";
import {
  AboutHeroSection,
  AccordionSection,
  ActionCardsSection,
  BookingModal,
  ContentCardSection,
  MediaGallerySection,
  ModernBookingSection,
  NumberedGridSection,
  PageMetadata,
  PricingCardsSection,
  SearchableDirectorySection,
  SplitMediaSection,
  TestimonialsSection,
  useBookingRequest,
} from "../../Components/ServicePageSections";
import "../../Components/ServicePageSections/ServicePageSections.css";
import pageData from "../../data/servicePages/airPurifierHumidifier";

const MaintenanceBenefitsLazy = lazy(() =>
  import("../../Components/MaintenanceBenefits/MaintenanceBenefits")
);
const MaintenanceBenefits = (props) => (
  <Suspense fallback={null}>
    <MaintenanceBenefitsLazy {...props} />
  </Suspense>
);

export default function AirPurifierHumidifierRepair() {
  const {
    modalOpen,
    selectedItem,
    openBooking,
    closeBooking,
    bookingState,
  } = useBookingRequest({
    content: pageData.booking,
    contact: pageData.contact,
  });

  return (
    <>
      <PageMetadata
        seo={pageData.seo}
        contact={pageData.contact}
        faqItems={pageData.faqs.items}
      />

      <main className="service-landing">
        {/* 1. Hero */}
        <AboutHeroSection
          content={pageData.hero}
          contact={pageData.contact}
          buttonStyle="classic"
          contentWidth={pageData.hero.contentWidth || "52%"}
          showPhone={false}
          showCall={false}
          showWhatsapp={true}
          tone="white"
        />

        {/* 2. Breadcrumbs */}
        <BreadCumb />

        {/* 3. Price Cards */}
        <PricingCardsSection
          content={pageData.pricing}
          onAction={openBooking}
          tone="soft"
        />
        
        {/* 4. Why Choose Us / Process */}
        <ActionCardsSection
          content={pageData.whyChooseUs}
          columns="three"
          tone="white"
        />

        {/* 5. Common Problems */}
        <NumberedGridSection
          content={pageData.commonProblems}
          contact={pageData.contact}
          columns="four"
<<<<<<< HEAD
          tone="white"
        />

        {/* 5. Why Choose Us / Process */}
        <SplitMediaSection
          content={pageData.whyChooseUs}
          contact={pageData.contact}
          showCta={true}
          imageSide="right"
=======
>>>>>>> 2a5a3af9f6887bb49e806cd854f386fff73ea03e
          tone="soft"
        />


        <NumberedGridSection
          content={pageData.process}
          contact={pageData.contact}
          variant="timeline"
          onAction={openBooking}
          tone="dark"
        />

        {/* 6. Benefits */}
        <MaintenanceBenefits
          {...pageData.benefits}
          showCta={true}
          contact={pageData.contact}
          tone="white"
        />

        {/* Brands We Deal With */}
        <SearchableDirectorySection
          content={pageData.brands}
          variant="compact"
          columns="three"
          tone="soft"
        />

        {/* 7. Terms and Conditions */}
        <ContentCardSection
          content={pageData.terms}
          tone="white"
        />

        {/* 8. FAQ */}
        <AccordionSection
          content={pageData.faqs}
          tone="soft"
        />

        {/* 9. Testimonials */}
        <TestimonialsSection
          content={pageData.testimonials}
          tone="white"
        />

        {/* Gallery */}
        <MediaGallerySection
          content={pageData.gallery}
          tone="soft"
        />

        {/* 10. Blogs */}
        <ActionCardsSection
          content={pageData.blogs}
          columns="three"
          tone="white"
        />

        {/* 11. Booking Form (Last) */}
        <ModernBookingSection
          content={pageData.booking}
          bookingState={bookingState}
          tone="soft"
        />
      </main>

      <BookingModal
        content={pageData.booking}
        open={modalOpen}
        onClose={closeBooking}
        selectedItem={selectedItem}
        bookingState={bookingState}
      />
    </>
  );
}

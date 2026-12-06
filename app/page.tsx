import TopBar from "@/components/TopBar";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import TrustBar from "@/components/TrustBar";
import ServicesOverview from "@/components/ServicesOverview";
import DetailedServices from "@/components/DetailedServices";
import ServiceAreas from "@/components/ServiceAreas";
import About from "@/components/About";
import StatsCounters from "@/components/StatsCounters";
import SuccessBars from "@/components/SuccessBars";
import Locations from "@/components/Locations";
import FAQ from "@/components/FAQ";
import Testimonials from "@/components/Testimonials";
import ConsultationForm from "@/components/ConsultationForm";
import Footer from "@/components/Footer";
import { faqs } from "@/lib/data";
import { site } from "@/lib/site";

/** Home page — sections render in the order defined by the brief. */
export default function HomePage() {
  return (
    <>
      {/* Fixed header stack: scrolling top bar + main navigation */}
      <div className="fixed inset-x-0 top-0 z-50">
        <TopBar />
        <Navbar />
      </div>
      <main>
        <Hero />
        <TrustBar />
        <ServicesOverview />
        <DetailedServices />
        <ServiceAreas />
        <About />
        <StatsCounters />
        <SuccessBars />
        <Locations />
        <FAQ />
        <Testimonials />
        <ConsultationForm />
      </main>
      <Footer />

      {/* Structured data: helps search engines show rich results for the business + FAQ */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify([
            {
              "@context": "https://schema.org",
              "@type": "ProfessionalService",
              name: site.name,
              legalName: site.legal.name,
              description: site.description,
              url: site.url,
              telephone: "+1-929-444-0437",
              email: site.contact.email,
              address: {
                "@type": "PostalAddress",
                streetAddress: site.contact.street,
                addressLocality: site.contact.city,
                addressRegion: site.contact.region,
                postalCode: site.contact.postalCode,
                addressCountry: site.contact.country,
              },
            },
            {
              "@context": "https://schema.org",
              "@type": "FAQPage",
              mainEntity: faqs.map((f) => ({
                "@type": "Question",
                name: f.question,
                acceptedAnswer: { "@type": "Answer", text: f.answer },
              })),
            },
          ]),
        }}
      />
    </>
  );
}

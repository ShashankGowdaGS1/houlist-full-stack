import ServiceDetails from "../components/services/ServiceDetails"
import ServicesSection from "../components/about/ServicesSection";
import Hero from "../components/ui/Hero";
import HowOurProcess from "../components/services/HowOurProcess";

export default function Services() {

  return (
    <>
      <Hero title="Services" breadcrumb="Services" />
      <ServicesSection />
      <HowOurProcess />
    </>
  );
}
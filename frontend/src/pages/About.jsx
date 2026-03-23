import Hero from "../components/ui/Hero";
import AboutSection from "../components/about/AboutSection";
import LatestBlogSection from "../components/about/LatestBlogSection";
import ServicesSection from "../components/about/ServicesSection";
//import TeamSection from "../components/about/TeamSection";
import TestimonialSection from "../components/about/TestimonialSection";

const About = () => {
  return (
    <>
      <Hero title="About" breadcrumb="About" />
      <AboutSection />
      <ServicesSection />
      {/* <TeamSection /> */}
      <TestimonialSection />
      <LatestBlogSection/>
    </>
  );
};

export default About;
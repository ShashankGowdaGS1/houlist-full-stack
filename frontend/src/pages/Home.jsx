import Hero from "../components/sections/Hero";
import WhyChooseHoulist from "../components/sections/WhyChooseHoulist";
import PropertyCard from "../components/sections/PropertyCard";
import MostPopularCities from "../components/sections/MostPopularCities";
import FollowSteps from "../components/sections/FollowSteps";
import ServicesSection from "../components/sections/ServicesSection";
import Testimonial from "../components/sections/Testimonial";
import Trending from "../components/sections/Trending";
import HomeAbout from "../components/sections/HomeAbout";

export default function Home() {
  return (
    <>
      <Hero />
      <HomeAbout />
      <WhyChooseHoulist />
      <PropertyCard />
      <MostPopularCities />
      <FollowSteps />
      {/* <ServicesSection /> */}
      <Testimonial />
      <Trending />
    </>
  );
}
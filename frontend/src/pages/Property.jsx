import PropertyList from "../components/property/property-list";
import Hero from "../components/ui/Hero";

const Property = () => {
  return (
    <div>

      <Hero title="Property" breadcrumb="Property" />

      {/* property listings here */}
      
      <PropertyList />
      
    </div>
  );
};

export default Property;
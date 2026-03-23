import Hero from "../components/ui/Hero";
import ContactSection from "../components/contact/ContactSection";
import FeaturedBlog from "../components/blog/FeaturedBlog";

const Contact = () => {
  return (
    <>
      <Hero title="Contact" breadcrumb="Contact" />
      <ContactSection />
      <FeaturedBlog />
    </>
  );
};

export default Contact;
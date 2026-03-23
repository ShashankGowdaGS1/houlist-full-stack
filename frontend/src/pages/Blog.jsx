import BlogSection from "../components/blog/BlogSection";
import FeaturedBlogContainer from "../components/blog/FeaturedBlogContainer";
import Hero from "../components/ui/Hero";

const Blog = () => {
  return (
    <>
        <Hero title="Blog" breadcrumb="Blog" />
        <FeaturedBlogContainer />
        <BlogSection />
    </>
  );
};

export default Blog
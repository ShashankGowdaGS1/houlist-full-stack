import { useEffect, useState } from "react";
import FeaturedBlog from "./FeaturedBlog";

export default function FeaturedBlogContainer() {
  const [blogs, setBlogs] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchBlogs = async () => {
      try {
        const res = await fetch("http://localhost:5000/api/blogs");
        const data = await res.json();
        setBlogs(data);
      } catch (err) {
        console.error("Error fetching blogs:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchBlogs();
  }, []);

  // ✅ LOADING STATE
  if (loading) {
    return (
      <div className="text-center py-20">
        <p className="text-gray-500">Loading blog...</p>
      </div>
    );
  }

  // ✅ EMPTY STATE
  if (!blogs.length) {
    return (
      <div className="text-center py-20">
        <p className="text-gray-500">No blogs available</p>
      </div>
    );
  }

  // ✅ PASS LATEST BLOG
  return <FeaturedBlog blog={blogs[0]} />;
}
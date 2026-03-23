import { Link } from "react-router-dom";
import { FiArrowRight } from "react-icons/fi";

import blog1 from "../../assets/images/news/news-04.png";
import blog2 from "../../assets/images/news/news-05.png";
import blog3 from "../../assets/images/news/news-06.png";

export default function LatestBlogSection() {

  const blogs = [
    {
      img: blog1,
      title: "Develop Relationships With Human Resource Adipisicing.",
      text: "Lorem ipsum, dolor sit amet consectetur adipisicing elit. Commodi, esse.",
    },
    {
      img: blog2,
      title: "Relationships With this Consectetur Resource.",
      text: "Lorem ipsum, dolor sit amet consectetur adipisicing elit. Commodi, esse.",
    },
    {
      img: blog3,
      title: "Sevelop Relationships Human Resource Amet Consectetur.",
      text: "Lorem ipsum, dolor sit amet consectetur adipisicing elit. Commodi, esse.",
    },
  ];

  return (
    <section className="py-15 bg-[#f7f7f7]">

      <div className="container mx-auto px-6">

        {/* heading */}
        <div className="text-center mb-16">

          <p className="tracking-[6px] uppercase text-primary mb-3">
            What's New Trending
          </p>

          <h2 className="text-5xl font-bold text-primary">
            Latest Blog <span className="font-light text-secondary">& Posts</span>
          </h2>

          {/* orange underline */}
          <div className="w-36 h-2 bg-orange-400 rounded-full mx-auto mt-6"></div>

        </div>

        {/* blog cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">

          {blogs.map((blog, index) => (
            <div
              key={index}
              className="bg-white rounded-xl shadow-md overflow-hidden group"
            >

              {/* image */}
              <div className="overflow-hidden">
                <img
                  src={blog.img}
                  alt="blog"
                  className="w-full h-[260px] object-cover transition-transform duration-500 group-hover:scale-110"
                />
              </div>

              {/* content */}
              <div className="p-8">

                <h3 className="text-2xl font-semibold text-primary mb-4 leading-snug">
                  {blog.title}
                </h3>

                <p className="text-primary/80 mb-6">
                  {blog.text}
                </p>

                {/* read more */}
                <Link
                  to="/blog"
                  className="inline-flex items-center gap-2 font-semibold text-primary hover:text-orange-500 transition"
                >
                  Read More
                  <FiArrowRight />
                </Link>

              </div>

            </div>
          ))}

        </div>

      </div>

    </section>
  );
}
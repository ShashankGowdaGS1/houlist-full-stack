import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";

import "swiper/css";

import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

import news1 from "../../assets/images/news/news-01.png";
import news2 from "../../assets/images/news/news-02.png";
import news3 from "../../assets/images/news/news-03.png";

const posts = [
  {
    img: news1,
    title: "Relationships With this Develop Ships Resource.",
  },
  {
    img: news2,
    title: "Sevelop Relationships Human Resource With Man.",
  },
  {
    img: news3,
    title: "Develop Relationships With Human Resource",
  },
];

export default function Trending() {

  return (
    <section className="flex flex-col lg:flex-row bg-[#f5f5f5]">

      {/* LEFT SIDE */}
      <div className="w-full lg:w-[40%] bg-white flex items-center justify-center py-16 px-8 lg:px-16">

        <div>

          <p className="uppercase tracking-[0.4em] text-primary text-sm mb-4">
            What's New Trending
          </p>

          <h2 className="text-4xl lg:text-5xl font-bold text-primary leading-tight mb-6">
            Latest Blog <br />
            <span className="font-light text-secondary">& Posts</span>
          </h2>

          <div className="w-24 h-1 bg-secondary mb-8"></div>

          <p className="text-gray-600 mb-10 leading-relaxed">
            Sed ut perspiciatis unde omnis iste natus error sit voluptatem
            accusantium doloremque laudantium.
          </p>

          <Link
            to="/blog"
            className="flex items-center gap-2 px-8 py-4 bg-secondary text-white rounded hover:bg-primary transition w-fit"
          >
            View All Blogs
            <ArrowRight size={18} />
          </Link>

        </div>

      </div>


      {/* RIGHT SIDE */}
      <div className="w-full lg:w-[60%] py-16 lg:py-24 px-6 lg:pr-10">

        <Swiper
          modules={[Autoplay]}
          autoplay={{
            delay: 3500,
            disableOnInteraction: false
          }}
          speed={700}
          spaceBetween={20}
          loop={true}

          breakpoints={{
            0: { slidesPerView: 1 },
            1024: { slidesPerView: 2 }
          }}
        >

          {posts.map((post, i) => (

            <SwiperSlide key={i} className="transition-all duration-700">

              <div className="px-4 lg:px-6">

                <div className="bg-white rounded-[28px] max-h-[600px] shadow-xl overflow-hidden">

                  {/* IMAGE */}
                  <img
                    src={post.img}
                    alt={post.title}
                    className="w-full h-[320px] object-cover"
                  />

                  {/* CONTENT */}
                  <div className="p-8 lg:p-10">

                    <h3 className="text-xl lg:text-2xl font-semibold text-primary leading-snug mb-6">
                      {post.title}
                    </h3>

                    <p className="text-gray-600 mb-8 leading-relaxed">
                      Lorem ipsum dolor sit amet consectetur adipisicing elit.
                      Commodi, esse.
                    </p>

                    <Link
                      to="/blog"
                      className="flex items-center gap-2 text-primary font-semibold hover:text-secondary transition"
                    >
                      Read More
                      <ArrowRight size={18} />
                    </Link>

                  </div>

                </div>

              </div>

            </SwiperSlide>

          ))}

        </Swiper>

      </div>

    </section>
  );
}
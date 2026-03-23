import ImageCursorTrail from "../ui/ImageCursorTrail"

import banner from "../../assets/images/resource/blog-banner.jpg"

import pro01 from "../../assets/images/gallery/pro-01.jpg"
import pro02 from "../../assets/images/gallery/pro-02.jpg"
import pro03 from "../../assets/images/gallery/pro-03.jpg"
import pro04 from "../../assets/images/gallery/pro-04.jpg"
import pro05 from "../../assets/images/gallery/pro-05.jpg"
import pro06 from "../../assets/images/gallery/pro-06.jpg"
import pro07 from "../../assets/images/gallery/pro-07.jpg"
import pro08 from "../../assets/images/gallery/pro-08.jpg"
import pro09 from "../../assets/images/gallery/pro-09.jpg"
import pro10 from "../../assets/images/gallery/pro-10.jpg"
import pro11 from "../../assets/images/gallery/pro-11.jpg"
import pro12 from "../../assets/images/gallery/pro-12.jpg"
import pro13 from "../../assets/images/gallery/pro-13.jpg"
import pro14 from "../../assets/images/gallery/pro-14.jpg"
import pro15 from "../../assets/images/gallery/pro-15.jpg"
import pro16 from "../../assets/images/gallery/pro-16.jpg"

const images = [
  pro01,pro02,pro03,pro04,
  pro05,pro06,pro07,pro08,
  pro09,pro10,pro11,pro12,
  pro13,pro14,pro15,pro16
]

const BlogHero = () => {
  return (
    <section className="w-full bg-background py-28">

      {/* Banner */}
      <div
        className="relative w-full h-[420px] overflow-hidden flex items-center justify-center"
        style={{
          backgroundImage: `url(${banner})`,
          backgroundSize: "cover",
          backgroundPosition: "center"
        }}
      >

        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-primary/70 via-primary/40 to-transparent z-0"></div>

        {/* Cursor Trail */}
        <div className="absolute inset-0 opacity-30 z-10">
          <ImageCursorTrail
            items={images}
            maxNumberOfImages={6}
            distance={20}
            imgClass="w-28 h-40 rounded-lg shadow-lg"
            className="w-full h-full"
          />
        </div>


        {/* Content */}
        <div className="relative z-20 text-center">

          <div className="backdrop-blur-lg bg-white/10 border border-white/20 rounded-3xl px-16 py-10 shadow-xl">

            {/* Breadcrumb */}
            <p className="text-sm tracking-widest uppercase text-white/80 mb-4">
              Home • Blog
            </p>

            <h1 className="text-5xl md:text-6xl font-bold text-white leading-tight">
              Real Estate Insights
            </h1>

            <p className="mt-4 text-lg text-white/80 italic">
              Articles, guides, and tips to help you find your perfect home
            </p>

          </div>

        </div>

      </div>

    </section>
  )
}

export default BlogHero
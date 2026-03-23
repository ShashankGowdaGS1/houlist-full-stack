import { useState } from "react"

const FeaturedBlog = ({ blog }) => {

  const [open,setOpen] = useState(false)

  if(!blog) return null

  return (

    <section className="py-20 bg-background">

      <div className="max-w-7xl mx-auto px-6">

        {/* SECTION TITLE */}

        <div className="text-center mb-16">

          <p
            className="uppercase tracking-[0.35em] text-sm mb-4"
            style={{color:"var(--color-secondary)"}}
          >
            Featured Article
          </p>

          <h2 className="text-4xl font-bold text-primary">
            Latest Real Estate Insights
          </h2>

        </div>


        {/* FEATURED CARD */}

        <div
          className="grid lg:grid-cols-2 rounded-xl overflow-hidden bg-white"
          style={{boxShadow:"var(--shadow-soft)"}}
        >

          {/* IMAGE */}

          <div className="overflow-hidden">

            <img
              src={blog.img}
              className="w-full h-[420px] object-cover hover:scale-110 transition duration-700"
            />

          </div>


          {/* CONTENT */}

          <div className="p-12 flex flex-col justify-center">

            <h3 className="text-3xl font-semibold text-primary mb-6">
              {blog.title}
            </h3>

            <p className="text-muted-foreground mb-8 leading-relaxed">
              {blog.content.desc}
            </p>

            <button
              onClick={()=>setOpen(true)}
              className="px-6 py-3 w-fit font-semibold rounded-md"
              style={{
                background:"var(--color-secondary)",
                color:"white"
              }}
            >
              Read Full Article
            </button>

          </div>

        </div>

      </div>


      {/* ARTICLE MODAL */}

      {open && (

        <div
          className="fixed inset-0 bg-black/60 flex items-center justify-center z-50 px-6"
          onClick={()=>setOpen(false)}
        >

          <div
            className="bg-white rounded-xl max-w-5xl w-full grid md:grid-cols-2 overflow-hidden animate-fadeIn relative"
            onClick={(e)=>e.stopPropagation()}
          >

            <button
              onClick={()=>setOpen(false)}
              className="absolute top-6 right-6 bg-white w-10 h-10 rounded-full shadow-lg flex items-center justify-center hover:scale-110 transition"
            >
              ✕
            </button>

            <img
              src={blog.img}
              className="w-full h-full object-cover"
            />

            <div className="p-10">

              <h2 className="text-3xl font-semibold mb-4">
                {blog.content.title}
              </h2>

              <p className="text-gray-600 mb-6">
                {blog.content.desc}
              </p>

              <ul className="space-y-3">

                {blog.content.points.map((point,i)=>(
                  <li key={i} className="text-primary">
                    → {point}
                  </li>
                ))}

              </ul>

            </div>

          </div>

        </div>

      )}

    </section>

  )

}

export default FeaturedBlog
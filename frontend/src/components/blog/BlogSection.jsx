import { useState } from "react"

/* images */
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

const blogs = [
{ id:1,img:pro01,title:"Modern Property Trends",content:{title:"Modern Property Trends",desc:"Real estate trends are evolving with smart technologies and sustainable architecture.",points:["Smart homes are increasing in value.","Buyers prefer energy-efficient houses.","Location and connectivity remain key.","Modern architecture attracts investors."]}},
{ id:2,img:pro02,title:"Luxury Homes Rising",content:{title:"Luxury Homes Rising",desc:"Demand for luxury homes has increased due to lifestyle upgrades and remote work.",points:["Luxury villas gaining popularity.","High-end amenities drive value.","Private outdoor spaces in demand.","Investors shifting to premium markets."]}},
{ id:3,img:pro03,title:"Future Smart Houses",content:{title:"Future Smart Houses",desc:"Smart houses integrate automation and AI to improve comfort and efficiency.",points:["Voice-controlled appliances.","AI-based security systems.","Energy automation saves cost.","Smart lighting and climate control."]}},
{ id:4,img:pro04,title:"Interior Design Ideas",content:{title:"Interior Design Ideas",desc:"Modern interior design focuses on minimalism and functionality.",points:["Neutral color palettes dominate.","Open spaces create comfort.","Natural lighting improves aesthetics.","Minimal furniture enhances space."]}},
{ id:5,img:pro05,title:"Buying First Property",content:{title:"Buying First Property",desc:"First-time buyers should evaluate budget, location and long-term value.",points:["Plan your financial budget.","Research neighborhood growth.","Check legal documentation.","Consider resale value."]}},
{ id:6,img:pro06,title:"Real Estate Market",content:{title:"Real Estate Market Insights",desc:"Market analysis helps buyers and investors understand property demand.",points:["Urban areas see higher demand.","Rental income is rising.","Investment properties grow steadily.","Market cycles affect pricing."]}},
{ id:7,img:pro07,title:"Villa Lifestyle",content:{title:"Villa Lifestyle",desc:"Villas provide luxury living with privacy and spacious outdoor areas.",points:["Private gardens and pools.","High-end architecture.","Exclusive communities.","Premium investment potential."]}},
{ id:8,img:pro08,title:"Home Investment",content:{title:"Property Investment Guide",desc:"Investing in property can provide long-term financial stability.",points:["Rental income potential.","Property appreciation over time.","Tax advantages.","Diversified investment strategy."]}},
{ id:9,img:pro09,title:"Urban Apartments",content:{title:"Urban Apartment Living",desc:"Urban apartments provide convenience and accessibility for city living.",points:["Close to business hubs.","Modern amenities.","Efficient living spaces.","High rental demand."]}},
{ id:10,img:pro10,title:"Architecture Trends",content:{title:"Architecture Trends",desc:"Contemporary architecture blends sustainability with aesthetic design.",points:["Green building materials.","Glass-heavy structures.","Open floor plans.","Eco-friendly construction."]}},
{ id:11,img:pro11,title:"Green Buildings",content:{title:"Green Building Movement",desc:"Sustainable construction is shaping the future of real estate.",points:["Solar-powered homes.","Eco insulation materials.","Rainwater harvesting.","Energy-efficient design."]}},
{ id:12,img:pro12,title:"Rental Properties",content:{title:"Rental Property Growth",desc:"Rental housing continues to grow due to increasing urban populations.",points:["Strong rental demand.","Stable monthly income.","Urban migration trends.","Short-term rentals rising."]}},
{ id:13,img:pro13,title:"Luxury Pools",content:{title:"Luxury Pool Design",desc:"Pools are becoming central elements of luxury home architecture.",points:["Infinite-edge pools trending.","Poolside entertainment areas.","Smart pool temperature control.","Luxury outdoor landscapes."]}},
{ id:14,img:pro14,title:"Beach Houses",content:{title:"Beach House Living",desc:"Beach houses combine vacation lifestyle with real estate investment.",points:["High tourism value.","Vacation rental income.","Premium coastal locations.","Relaxing lifestyle benefits."]}},
{ id:15,img:pro15,title:"Modern Interiors",content:{title:"Modern Interior Spaces",desc:"Interior trends focus on comfort, technology and sustainability.",points:["Minimalist furniture.","Smart lighting.","Eco materials.","Open-plan living rooms."]}},
{ id:16,img:pro16,title:"Property Marketing",content:{title:"Real Estate Marketing",desc:"Digital marketing plays a key role in selling properties today.",points:["Virtual property tours.","Social media promotion.","Professional photography.","Online listing platforms."]}}
]

const BlogSection = () => {

const [page,setPage] = useState(1)
const [selected,setSelected] = useState(null)

const perPage = 6
const start = (page-1)*perPage
const current = blogs.slice(start,start+perPage)
const totalPages = Math.ceil(blogs.length/perPage)

return (

<section className="py-28 bg-muted">

<div className="max-w-7xl mx-auto px-6">

{/* BLOG GRID */}

<div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">

{current.map(blog => (

<div
key={blog.id}
className="group rounded-xl overflow-hidden bg-white transition-all duration-500 hover:-translate-y-4"
style={{boxShadow:"var(--shadow-card)"}}
>

<div className="overflow-hidden">

<img
src={blog.img}
className="w-full h-[240px] object-cover group-hover:scale-110 transition duration-700"
/>

</div>

<div className="p-6">

<h4 className="text-xl font-semibold text-primary">
{blog.title}
</h4>

<button
onClick={()=>setSelected(blog)}
className="mt-4 font-medium cursor-pointer"
style={{color:"var(--color-secondary)"}}
>
Read Article →
</button>

</div>

</div>

))}

</div>


{/* PAGINATION */}

<div className="flex justify-center gap-4 mt-16">

{Array.from({length:totalPages}).map((_,i)=>(

<button
key={i}
onClick={()=>setPage(i+1)}
className="w-10 h-10 rounded-full"
style={{
background:page===i+1 ? "var(--color-primary)" : "white",
color:page===i+1 ? "white" : "var(--color-primary)",
border:"1px solid var(--color-primary)"
}}
>
{i+1}
</button>

))}

</div>

</div>


{/* ARTICLE MODAL */}

{selected && (

<div
className="fixed inset-0 bg-black/60 flex items-center justify-center z-50 px-6"
onClick={()=>setSelected(null)}
>

<div
className="bg-white rounded-xl max-w-5xl w-full grid md:grid-cols-2 overflow-hidden animate-fadeIn relative"
onClick={(e)=>e.stopPropagation()}
>

<button
onClick={()=>setSelected(null)}
className="absolute top-6 right-6 bg-white w-10 h-10 rounded-full shadow-lg flex items-center justify-center hover:scale-110 transition"
>
✕
</button>

<img
src={selected.img}
className="w-full h-full object-cover"
/>

<div className="p-10">

<h2 className="text-3xl font-semibold mb-4">
{selected.content.title}
</h2>

<p className="text-gray-600 mb-6">
{selected.content.desc}
</p>

<ul className="space-y-3">

{selected.content.points.map((point,i)=>(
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

export default BlogSection
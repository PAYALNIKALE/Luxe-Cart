// "use client";

// import { useState } from "react";
// import Image from "next/image";
// import { products } from "@/data/products";
// import { motion } from "framer-motion";
// import { Star, Heart } from "lucide-react";

// export default function ProductSlugPage({ params }) {
//   const product = products.find(p => p.slug === params.slug);

//   const [activeImage, setActiveImage] = useState(product.images[0]);
//   const [activeColor, setActiveColor] = useState(product.colors[0]);
//   const [activeSize, setActiveSize] = useState("XL");
//   const [qty, setQty] = useState(1);
//   const [wishlisted, setWishlisted] = useState(false);

//   return (
//     <motion.div
//       initial={{ opacity: 0, y: 40 }}
//       animate={{ opacity: 1, y: 0 }}
//       transition={{ duration: 0.6 }}
//       className="max-w-7xl mx-auto px-4 py-10"
//     >
//       <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">

//         {/* IMAGES */}
//         <div>
//           <div className="overflow-hidden rounded-xl bg-[#F6F1EB] group">
//             <Image
//               src={activeImage}
//               alt={product.title}
//               width={600}
//               height={750}
//               className="w-full h-auto object-cover transition-transform duration-500 group-hover:scale-110"
//             />
//           </div>

//           {/* THUMBNAILS */}
//           <div className="flex gap-3 mt-4">
//             {product.images.map((img, i) => (
//               <button
//                 key={i}
//                 onClick={() => setActiveImage(img)}
//                 className={`w-20 h-24 rounded-lg overflow-hidden border
//                   ${activeImage === img ? "border-[#C2A26D]" : "border-gray-300"}`}
//               >
//                 <Image src={img} alt="" width={80} height={100} />
//               </button>
//             ))}
//           </div>
//         </div>

//         {/* CONTENT */}
//         <div className="space-y-6">
//           <div className="flex justify-between items-start">
//             <h1 className="text-3xl font-serif">{product.title}</h1>
//             <button
//               onClick={() => setWishlisted(!wishlisted)}
//               className="p-2 rounded-full border"
//             >
//               <Heart
//                 size={22}
//                 className={wishlisted ? "fill-red-500 text-red-500" : ""}
//               />
//             </button>
//           </div>

//           {/* RATING */}
//           <div className="flex items-center gap-2">
//             <div className="flex text-yellow-500">
//               {[...Array(5)].map((_, i) => (
//                 <Star key={i} size={16} fill="currentColor" />
//               ))}
//             </div>
//             <span className="text-sm text-gray-500">
//               {product.rating} ({product.reviews} Reviews)
//             </span>
//           </div>

//           {/* PRICE */}
//           <div className="flex items-center gap-3">
//             <span className="text-2xl font-semibold text-[#5C4033]">
//               ${product.price}.00
//             </span>
//             <span className="line-through text-gray-400">
//               ${product.oldPrice}.00
//             </span>
//           </div>

//           <p className="text-gray-600">{product.description}</p>

//           {/* COLORS */}
//           <div>
//             <h4 className="font-medium mb-2">Color</h4>
//             <div className="flex gap-3">
//               {product.colors.map(color => (
//                 <button
//                   key={color}
//                   onClick={() => setActiveColor(color)}
//                   className={`w-8 h-8 rounded-full border-2 transition
//                     ${activeColor === color ? "border-black scale-110" : "border-gray-300"}`}
//                   style={{ backgroundColor: color }}
//                 />
//               ))}
//             </div>
//           </div>

//           {/* SIZES */}
//           <div>
//             <h4 className="font-medium mb-2">Size</h4>
//             <div className="flex gap-2 flex-wrap">
//               {product.sizes.map(size => (
//                 <button
//                   key={size}
//                   onClick={() => setActiveSize(size)}
//                   className={`px-4 py-2 border rounded-md text-sm
//                     ${activeSize === size
//                       ? "bg-[#C2A26D] text-white border-[#C2A26D]"
//                       : "border-gray-300"}`}
//                 >
//                   {size}
//                 </button>
//               ))}
//             </div>
//           </div>

//           {/* QTY & CTA */}
//           <div className="flex flex-wrap gap-4">
//             <div className="flex border rounded-md">
//               <button onClick={() => setQty(Math.max(1, qty - 1))} className="px-4">−</button>
//               <span className="px-4 py-2">{qty}</span>
//               <button onClick={() => setQty(qty + 1)} className="px-4">+</button>
//             </div>

//             <button className="px-6 py-3 bg-black text-white rounded-md">
//               Add to Cart
//             </button>

//             <button className="px-6 py-3 bg-[#C2A26D] text-white rounded-md">
//               Buy Now
//             </button>
//           </div>
//         </div>
//       </div>
//     </motion.div>
//   );
// }




"use client";

import Image from "next/image";
import { useParams } from "next/navigation";
import { products } from "@/data/products";

export const products = [
  // WOMEN
  {
    id: 1,
    title: "Floral Kurti",
    price: 1299,
    category: "women",
    slug: "floral-kurti",
    img: "/assets/PRODUCTS-WOMENS/kurties1.jpg",
  },
  {
    id: 2,
    title: "Pink Kurti",
    price: 1599,
    category: "women",
    slug: "pink-kurti",
    img: "/assets/PRODUCTS-WOMENS/kurties2.jpg",
  },

  // MEN
  {
    id: 3,
    title: "Men Casual Shirt",
    price: 1799,
    category: "men",
    slug: "men-casual-shirt",
    img: "/assets/PRODUCTS-MENS/shirt1.jpg",
  },
  {
    id: 4,
    title: "Men Kurta",
    price: 1999,
    category: "men",
    slug: "men-kurta",
    img: "/assets/PRODUCTS-MENS/kurta1.jpg",
  },

  // KIDS
  {
    id: 5,
    title: "Kids Dress",
    price: 999,
    category: "kids",
    slug: "kids-dress",
    img: "/assets/PRODUCTS-KIDS/kids1.jpg",
  },

  // ELECTRONICS
  {
    id: 6,
    title: "Wireless Headphones",
    price: 2999,
    category: "electronics",
    slug: "wireless-headphones",
    img: "/assets/PRODUCTS-ELECTRONICS/headphone1.jpg",
  },
];

export default function ProductDetail() {
  const { slug } = useParams();
  const product = products.find(p => p.slug === slug);

  if (!product) return <div>Product not found</div>;

  return (
    <section className="max-w-6xl mx-auto px-4 py-10 grid md:grid-cols-2 gap-10">
      <div className="relative h-[420px] bg-gray-100 rounded-xl overflow-hidden">
        <Image src={product.img} alt={product.title} fill className="object-cover" />
      </div>

      <div>
        <h1 className="text-3xl font-semibold">{product.title}</h1>
        <p className="text-xl mt-4">₹{product.price}</p>
      </div>
    </section>
  );
}


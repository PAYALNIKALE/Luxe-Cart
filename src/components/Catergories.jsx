"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";



const categories = [
  {
    title: "Women",
    href: "/women",
    img: "/assets/CAT-women.webp",
  },
  {
    title: "Men",
    href: "/men",
    img: "/assets/CAT-men.webp",
  },
  {
    title: "Kids",
    href: "/kids",
    img: "/assets/CAT-kids.webp",
  },
  {
    title: "Electronics",
    href: "/electronics",
    img: "/assets/CAT-electronics.webp",
  },
];

export default function Categories() {
  return (
    <section className="w-full bg-[#f2e3cd] py-16">
      <div className="max-w-7xl mx-auto px-4">
        
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <p className="text-xs tracking-[0.3em] text-gray-500 uppercase">
            Shop by Categories
          </p>
          <h2 className="mt-3 text-3xl md:text-4xl font-playfair font-semibold text-gray-900">
            Popular Categories
          </h2>
        </motion.div>

        {/* Categories Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-4 gap-8">
          {categories.map((cat, index) => (
            <motion.div
              key={cat.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
            >
              <Link href={cat.href}>
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="group cursor-pointer flex flex-col items-center"
                >
                  {/* Image */}
                  <div className="relative w-[160px] h-[220px] md:w-[190px] md:h-[260px] 
                                  rounded-full overflow-hidden border border-dashed border-gray-400 
                                  p-2 transition-all duration-300 group-hover:border-gray-700">
                    <div className="relative w-full h-full rounded-full overflow-hidden">
                      <Image
                        src={cat.img}
                        alt={cat.title}
                        fill
                        className="object-cover transition-transform duration-500 
                                   group-hover:scale-110"
                      />
                    </div>
                  </div>

                  {/* Title */}
                  <h3 className="mt-5 text-lg font-medium text-gray-900">
                    {cat.title}
                  </h3>

                  <span className="mt-1 text-sm text-gray-500">
                    Explore Collection
                  </span>
                </motion.div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

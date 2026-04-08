"use client";

import Image from "next/image";
import { motion } from "framer-motion";

const categories = [
  {
    title: "For Women’s",
    items: "2500+ Items",
    list: [
      "Blazers",
      "T-Shirts & Blouses",
      "Dresses",
      "Jackets & Coats",
      "Jeans",
      "Sarees",
    ],
    image: "/assets/womens.showcase.webp",
  },
  {
    title: "For Men’s",
    items: "1500+ Items",
    list: ["Blazers", "T-Shirts & Shirts", "Jackets & Coats", "Jeans"],
    image: "/assets/mens.showcase.webp",
  },
  {
    title: "Accessories",
    items: "800+ Items",
    list: [
      "Bags",
      "Belts",
      "Watches",
      "Sunglasses",
      "Wallets",
    ],
    image: "/assets/accessories.showcase.webp", // ✅ fixed
  },
];

export default function CategoryShowcase() {
  return (
    <section className="max-w-7xl mx-auto px-4 py-16">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {categories.map((cat, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: index * 0.15 }}
            viewport={{ once: true }}
            whileHover={{ y: -8 }}
            className="bg-[#dad2c2] rounded-2xl shadow-md overflow-hidden group cursor-pointer transition-all"
          >
            {/* IMAGE */}
            <div className="relative w-full h-[260px] md:h-[300px] overflow-hidden">
              <Image
                src={cat.image}
                alt={cat.title}
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-110"
              />
            </div>

            {/* CONTENT */}
            <div className="p-6">
              <span className="text-sm text-gray-600 font-medium">
                {cat.items}
              </span>

              <h3 className="text-2xl font-semibold mt-1 mb-4 transition-colors duration-300 group-hover:text-[#8b5e3c]">
                {cat.title}
              </h3>

              <ul className="space-y-1 text-gray-600 text-sm">
                {Array.isArray(cat.list) &&
                  cat.list.map((item, i) => (
                    <li
                      key={i}
                      className="transition-all duration-300 group-hover:translate-x-1"
                    >
                      • {item}
                    </li>
                  ))}
              </ul>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

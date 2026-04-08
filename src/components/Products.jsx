"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { FiHeart } from "react-icons/fi";
import { toggleWishlist, isWishlisted } from "@/utils/wishlist";
import { useEffect, useState } from "react";
import { products } from "@/data/product";

export default function Products({ category }) {
  const filtered =
    category === "all"
      ? products
      : products.filter(p => p.category === category);

  return (
    <section className="px-4 md:px-10 py-10">
      <div className="max-w-7xl mx-auto grid md:grid-cols-[220px_1fr] gap-8">

        {/* LEFT FILTER */}
        <aside className="hidden md:block">
          <h3 className="font-semibold mb-4">Categories</h3>
          <ul className="space-y-2 text-sm text-gray-600">
            <li>Women</li>
            <li>Men</li>
            <li>Kids</li>
            <li>Electronics</li>
          </ul>
        </aside>

        {/* PRODUCTS GRID */}
        <motion.div layout className="grid grid-cols-2 md:grid-cols-3 gap-6">
          {filtered.map(item => (
            <motion.div
              key={item.id}
              whileHover={{ y: -8 }}
              className="relative group"
            >
              <WishlistButton productId={item.id} />

              <Link href={`/products/${item.slug}`}>
                <div className="relative h-[260px] sm:h-[320px] bg-gray-100 rounded-xl overflow-hidden">
                  <Image
                    src={item.img}
                    alt={item.title}
                    fill
                    className="object-cover group-hover:scale-110 transition"
                  />
                </div>
                <div className="mt-3">
                  <h4 className="text-sm font-medium">{item.title}</h4>
                  <p className="text-sm text-gray-500">₹{item.price}</p>
                </div>
              </Link>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

/* ❤️ WISHLIST BUTTON */
function WishlistButton({ productId }) {
  const [active, setActive] = useState(false);

  useEffect(() => {
    setActive(isWishlisted(productId));
  }, [productId]);

  const handleClick = (e) => {
    e.preventDefault();
    e.stopPropagation();
    toggleWishlist(productId);
    setActive(!active);
  };

  return (
    <button
      onClick={handleClick}
      className="absolute top-3 right-3 z-20 bg-white p-2 rounded-full shadow"
    >
      <FiHeart
        className={`text-lg ${
          active ? "fill-red-500 text-red-500" : "text-gray-500"
        }`}
      />
    </button>
  );
}

"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { useEffect, useState } from "react";

const images = [
  "/assets/hero.webp",
  "/assets/hero1.webp",
  "/assets/hero2.webp",
  "/assets/hero3.webp",
  "/assets/hero4.webp",
  "/assets/hero5.webp",
];

export default function HeroSlider() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % images.length);
    }, 4500);
    return () => clearInterval(interval);
  }, []);

  return (
    <section
      className="
        relative
        w-full
        overflow-hidden
        pt-[72px]   /* SAME AS NAVBAR HEIGHT */
        h-[calc(100vh-72px)]
      "
    >
      {/* Slides */}
      {images.map((img, i) => (
        <motion.div
          key={i}
          initial={{ opacity: 0, scale: 1.06 }}
          animate={{
            opacity: i === index ? 1 : 0,
            scale: i === index ? 1 : 1.06,
          }}
          transition={{ duration: 1.1, ease: "easeInOut" }}
          className="absolute inset-0"
        >
          <Image
            src={img}
            alt="LUXE-CART"
            fill
            sizes="100vw"
            priority={i === 0}
            className="object-cover"
          />
        </motion.div>
      ))}

      {/* Overlay */}
      <div className="absolute inset-0 bg-black/25 z-[1]" />

      {/* Text */}
      <div className="relative z-[2] h-full flex items-center">
        <div className="px-6 md:px-24 text-amber-50 max-w-6xl">
          <motion.h1
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8 }}
            className="font-playfair text-4xl md:text-7xl font-bold"
          >
            LUXE-CART
            <br />
            <span className="italic font-light text-white/90">
              Redefining Premium Fashion
            </span>
          </motion.h1>

          <motion.p
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="mt-6 max-w-xl text-sm md:text-lg font-bold text-black/90"
          >
            Discover hand-picked luxury styles crafted for timeless elegance.
          </motion.p>

          <motion.button
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.4, duration: 0.6 }}
            className="mt-8 rounded-full cursor-pointer bg-white text-black px-10 py-3 text-sm font-semibold hover:bg-black hover:text-white transition"
          >
            Shop Collection
          </motion.button>
        </div>
      </div>
    </section>
  );
}

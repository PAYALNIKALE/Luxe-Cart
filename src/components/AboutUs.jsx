"use client";

import Image from "next/image";
import { motion } from "framer-motion";

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: (i = 1) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: i * 0.15,
      duration: 0.6,
      ease: "easeOut",
    },
  }),
};

export default function AboutUs() {
  return (
    <section className="w-full bg-[#7f6e52] py-24 px-4 text-[#2b2b2b]">
      <div className="max-w-7xl mx-auto">

        {/* Heading */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="text-center mb-24"
        >
          <h2 className="text-4xl md:text-5xl font-cinzel font-bold text-[#3b2a20]">
            About Us
          </h2>
          <p className="mt-5 max-w-2xl mx-auto text-[#1d1917] text-base md:text-lg leading-relaxed">
            Rooted in Indian craftsmanship and guided by modern aesthetics, we
            create fashion that feels timeless, thoughtful, and effortlessly
            elegant.
          </p>
        </motion.div>

        {/* Content Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-20 items-center">

          {/* Image Block */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="w-full"
          >
            <div className="relative w-full aspect-[4/3] overflow-hidden rounded-3xl shadow-sm">
              <Image
                src="/assets/aboutus1.webp"
                alt="Indian Craftsmanship"
                fill
                className="object-cover"
              />
            </div>
          </motion.div>

          {/* Text Block */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="bg-[#fffaf3] p-8 md:p-10 rounded-3xl shadow-sm"
          >
            <h3 className="text-2xl font-playfair font-semibold text-[#3b2a20] mb-4">
              Our Story
            </h3>
            <p className="text-[#5f5147] leading-relaxed">
              Our journey began with a simple idea — fashion should feel personal
              and meaningful. Inspired by India’s rich textile heritage and
              evolving global sensibilities, we create designs that blend
              tradition with modern elegance.
              <br /><br />
              Each piece reflects skilled craftsmanship, carefully sourced
              fabrics, and an attention to detail that honours generations of
              artisans.
            </p>
          </motion.div>

          {/* Text Block */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="order-2 md:order-1 bg-[#ebe4db] p-8 md:p-10 rounded-3xl shadow-sm"
          >
            <h3 className="text-2xl font-playfair font-semibold text-[#3b2a20] mb-4">
              What We Believe
            </h3>
            <p className="text-[#5f5147] leading-relaxed">
              We believe in slow, responsible fashion. Our collections are
              designed to last beyond trends, offering comfort, versatility, and
              refined style for everyday Indian living.
              <br /><br />
              From ethical sourcing to precise finishing, every step reflects
              our commitment to quality and sustainability.
            </p>
          </motion.div>

          {/* Image Block */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="order-1 md:order-2"
          >
            <div className="relative w-full aspect-[4/3] overflow-hidden rounded-3xl shadow-sm">
              <Image
                src="/assets/abousus2.webp"
                alt="Sustainable Fashion India"
                fill
                className="object-cover"
              />
            </div>
          </motion.div>

          {/* Image Block */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <div className="relative w-full aspect-[4/3] overflow-hidden rounded-3xl shadow-sm">
              <Image
                src="/assets/aboutus3.webp"
                alt="Modern Indian Style"
                fill
                className="object-cover"
              />
            </div>
          </motion.div>

          {/* Text Block */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="bg-[#fffaf3] p-8 md:p-10 rounded-3xl shadow-sm"
          >
            <h3 className="text-2xl font-playfair font-semibold text-[#3b2a20] mb-4">
              Designed for Today
            </h3>
            <p className="text-[#5f5147] leading-relaxed">
              Our designs are made for those who appreciate simplicity with
              sophistication. From everyday essentials to statement pieces, our
              collections transition seamlessly from work to weekend.
            </p>
          </motion.div>

          {/* Text Block */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="order-2 md:order-1 bg-[#fffaf3] p-8 md:p-10 rounded-3xl shadow-sm"
          >
            <h3 className="text-2xl font-playfair font-semibold text-[#3b2a20] mb-4">
              Our Promise
            </h3>
            <p className="text-[#5f5147] leading-relaxed">
              We promise authenticity, care, and consistency. Our goal is not
              just to create fashion, but to build a brand that represents trust,
              pride, and individuality — proudly rooted in India.
            </p>
          </motion.div>

          {/* Image Block */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="order-1 md:order-2"
          >
            <div className="relative w-full aspect-[4/5] overflow-hidden rounded-3xl shadow-sm">
              <Image
                src="/assets/aboutus4.webp"
                alt="Indian Brand Identity"
                fill
                className="object-cover"
              />
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}

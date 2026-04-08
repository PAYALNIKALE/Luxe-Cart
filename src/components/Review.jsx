"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { FaStar } from "react-icons/fa";

import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";

import "swiper/css";

const reviews = [
  {
    name: "Jess I.",
    img: "https://randomuser.me/api/portraits/women/44.jpg",
    text:
      "Great customer service. The stylist helped me pick the perfect pieces. Shipping was super fast."
  },
  {
    name: "Maeve K.",
    img: "https://randomuser.me/api/portraits/women/65.jpg",
    text:
      "The quality is amazing. Everything fits perfectly and feels premium."
  },
  {
    name: "Kara S.",
    img: "https://randomuser.me/api/portraits/women/12.jpg",
    text:
      "Fashion-forward designs and super comfortable. I love this store!"
  },
  {
    name: "Jahne R.",
    img: "https://randomuser.me/api/portraits/women/30.jpg",
    text:
      "Every order arrives on time and looks even better in person."
  },
  {
    name: "Emily W.",
    img: "https://randomuser.me/api/portraits/women/50.jpg",
    text:
      "Customer support is excellent. They helped me with sizing instantly."
  },
  {
    name: "Sophia L.",
    img: "https://randomuser.me/api/portraits/women/22.jpg",
    text:
      "High-quality fabrics and beautiful designs. Worth every penny."
  },
  {
    name: "Natalie P.",
    img : "https://randomuser.me/api/portraits/women/18.jpg",
    text:
      "This is my go-to brand now. Always impressed with the collections."
  },
  {
    name: "Olivia M.",
    img : "https://randomuser.me/api/portraits/women/9.jpg",
    text:
      "Stylish, classy, and comfortable. Exactly what I was looking for."
  }
];

export default function Review() {
  return (
    <section className="w-full py-20 bg-[#ece1b9]">
      <div className="max-w-7xl mx-auto px-4">
        <h2 className="text-center text-3xl font-semibold mb-14">
          Customer Reviews
        </h2>

        <Swiper
          modules={[Autoplay]}
          autoplay={{
            delay: 2500,
            disableOnInteraction: false
          }}
          loop={true}
          spaceBetween={30}
          slidesPerView={1}
          breakpoints={{
            640: { slidesPerView: 2 },
            1024: { slidesPerView: 4 }
          }}
        >
          {reviews.map((review, index) => (
            <SwiperSlide key={index}>
              <motion.div
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                viewport={{ once: true }}
                whileHover={{ y: -6 }}
                className="relative bg-[#c1aa69] rounded-lg pt-16 pb-8 px-6 text-center shadow-md h-full"
              >
                {/* Avatar */}
                <div className="absolute -top-10 left-1/2 -translate-x-1/2">
                  <div className="w-20 h-20 rounded-full overflow-hidden border-4 border-white">
                    <Image
                      src={review.image}
                      alt={review.name}
                      width={80}
                      height={80}
                      className="object-cover"
                    />
                  </div>
                </div>

                {/* Name */}
                <h3 className="font-semibold text-lg mb-3">
                  {review.name}
                </h3>

                {/* Review Text */}
                <p className="text-sm text-gray-700 mb-4 leading-relaxed">
                  {review.text}
                </p>

                {/* Stars */}
                <div className="flex justify-center gap-1 text-gray-700">
                  {[...Array(5)].map((_, i) => (
                    <FaStar key={i} size={14} />
                  ))}
                </div>
              </motion.div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
}

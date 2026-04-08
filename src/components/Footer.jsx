"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  FiFacebook,
  FiInstagram,
  FiTwitter,
  FiChevronDown,
} from "react-icons/fi";
import { AiOutlineGoogle } from "react-icons/ai";

export default function Footer() {
  const [openShop, setOpenShop] = useState(false);
  const [openSupport, setOpenSupport] = useState(false);

  return (
    <footer className="bg-gradient-to-b from-[#3A2218] to-[#2A160F] text-[#F3EBDD] relative">

      {/* ================= MAIN FOOTER ================= */}
      <div className="max-w-7xl mx-auto px-6 py-20 grid grid-cols-1 md:grid-cols-4 gap-12">

        {/* Brand */}
        <div className="space-y-5">
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-full bg-[#C2A26D] flex items-center justify-center text-white font-bold">
              LC
            </div>
            <h2 className="font-cinzel text-xl tracking-widest">LUXE CART</h2>
          </div>

          <p className="font-inter text-sm text-[#E7D8C7] leading-relaxed">
            Crafting fashion that speaks the language of elegance and comfort.
            Designed for the modern luxury lifestyle.
          </p>

          {/* Social Icons */}
          <div className="flex gap-4 pt-2">
            {[FiFacebook, FiInstagram, FiTwitter, AiOutlineGoogle].map(
              (Icon, i) => (
                <Link
                  key={i}
                  href="#"
                  className="p-2 rounded-full border border-[#C2A26D]/40
                             hover:bg-[#C2A26D] hover:text-white
                             transition cursor-pointer"
                >
                  <Icon />
                </Link>
              )
            )}
          </div>
        </div>

        {/* ================= SHOP (DESKTOP) ================= */}
        <div className="hidden md:block">
          <h3 className="font-playfair text-lg mb-4">Shop</h3>
          <ul className="space-y-2 font-inter text-sm text-[#E7D8C7]">
            <li><Link className="cursor-pointer transition hover:text-white" href="/new-arrivals">New Arrivals</Link></li>
            <li><Link className="cursor-pointer transition hover:text-white" href="/women">Women</Link></li>
            <li><Link className="cursor-pointer transition hover:text-white" href="/men">Men</Link></li>
            <li><Link className="cursor-pointer transition hover:text-white" href="/accessories">Accessories</Link></li>
            <li><Link className="cursor-pointer transition hover:text-white" href="/sale">Sale</Link></li>
          </ul>
        </div>

        {/* ================= SUPPORT (DESKTOP) ================= */}
        <div className="hidden md:block">
          <h3 className="font-playfair text-lg mb-4">Support</h3>
          <ul className="space-y-2 font-inter text-sm text-[#E7D8C7]">
            <li><Link className="cursor-pointer transition hover:text-white" href="/track-order">Track Order</Link></li>
            <li><Link className="cursor-pointer transition hover:text-white" href="/returns">Returns & Exchanges</Link></li>
            <li><Link className="cursor-pointer transition hover:text-white" href="/shipping">Shipping Info</Link></li>
            <li><Link className="cursor-pointer transition hover:text-white" href="/size-guide">Size Guide</Link></li>
            <li><Link className="cursor-pointer transition hover:text-white" href="/contact">Contact Us</Link></li>
          </ul>
        </div>

        {/* ================= NEWSLETTER ================= */}
        <div>
          <h3 className="font-playfair text-lg mb-4">Newsletter</h3>
          <p className="font-inter text-sm text-[#E7D8C7] mb-4">
            Subscribe to get special offers, giveaways, and luxury updates.
          </p>

          <div className="flex flex-col gap-3">
            <input
              type="email"
              placeholder="Enter your email"
              className="px-4 py-3 rounded-lg bg-[#3F261B]
                         border border-[#C2A26D]/40 text-white
                         outline-none transition focus:border-[#C2A26D]"
            />

            {/* ONLY animation added */}
            <motion.button
              whileHover={{
                scale: 1.04,
                boxShadow: "0px 0px 18px rgba(194,162,109,0.6)",
              }}
              whileTap={{ scale: 0.95 }}
              transition={{ type: "spring", stiffness: 260, damping: 18 }}
              className="py-3 rounded-lg bg-[#F3EBDD] text-[#3A2218]
                         font-medium transition cursor-pointer"
            >
              Subscribe
            </motion.button>
          </div>
        </div>
      </div>

      {/* ================= MOBILE DROPDOWNS ================= */}
      <div className="md:hidden px-6 pb-28 space-y-4">

        <button
          onClick={() => setOpenShop(!openShop)}
          className="w-full flex justify-between items-center
                     font-playfair text-lg cursor-pointer transition"
        >
          Shop
          <FiChevronDown className={`transition ${openShop && "rotate-180"}`} />
        </button>

        <div className={`overflow-hidden transition-all duration-300 ${openShop ? "max-h-60 opacity-100" : "max-h-0 opacity-0"}`}>
          <ul className="pl-2 space-y-2 text-sm text-[#E7D8C7]">
            <li><Link className="cursor-pointer transition hover:text-white" href="/new-arrivals">New Arrivals</Link></li>
            <li><Link className="cursor-pointer transition hover:text-white" href="/women">Women</Link></li>
            <li><Link className="cursor-pointer transition hover:text-white" href="/men">Men</Link></li>
            <li><Link className="cursor-pointer transition hover:text-white" href="/accessories">Accessories</Link></li>
            <li><Link className="cursor-pointer transition hover:text-white" href="/sale">Sale</Link></li>
          </ul>
        </div>

        <button
          onClick={() => setOpenSupport(!openSupport)}
          className="w-full flex justify-between items-center
                     font-playfair text-lg cursor-pointer transition"
        >
          Support
          <FiChevronDown className={`transition ${openSupport && "rotate-180"}`} />
        </button>

        <div className={`overflow-hidden transition-all duration-300 ${openSupport ? "max-h-60 opacity-100" : "max-h-0 opacity-0"}`}>
          <ul className="pl-2 space-y-2 text-sm text-[#E7D8C7]">
            <li><Link className="cursor-pointer transition hover:text-white" href="/track-order">Track Order</Link></li>
            <li><Link className="cursor-pointer transition hover:text-white" href="/returns">Returns & Exchanges</Link></li>
            <li><Link className="cursor-pointer transition hover:text-white" href="/shipping">Shipping Info</Link></li>
            <li><Link className="cursor-pointer transition hover:text-white" href="/size-guide">Size Guide</Link></li>
            <li><Link className="cursor-pointer transition hover:text-white" href="/contact">Contact Us</Link></li>
          </ul>
        </div>
      </div>

      {/* ================= BOTTOM BAR ================= */}
      <div className="border-t border-[#C2A26D]/20">

        <div className="hidden md:flex max-w-7xl mx-auto px-6 py-6 items-center justify-between text-sm">
          <p>© 2026 LUXE CART. All rights reserved.</p>
          <div className="flex gap-6">
            <Link className="cursor-pointer transition hover:text-white" href="/privacy-policy">Privacy Policy</Link>
            <Link className="cursor-pointer transition hover:text-white" href="/terms">Terms of Service</Link>
            <Link className="cursor-pointer transition hover:text-white" href="/cookies">Cookie Policy</Link>
          </div>
        </div>

        <motion.div
          initial={{ y: 40, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.5 }}
          className="md:hidden fixed bottom-0 left-0 right-0 z-50
                     bg-[#2A160F]/95 backdrop-blur
                     border-t border-[#C2A26D]/30"
        >
          <div className="px-6 py-4 flex justify-between text-xs">
            <span>© 2026 LUXE CART</span>

            <div className="flex gap-5">
              {["Privacy", "Terms", "Cookies"].map((label, i) => (
                <Link
                  key={i}
                  href={`/${label.toLowerCase()}`}
                  className="cursor-pointer transition hover:text-[#C2A26D]"
                >
                  {label}
                </Link>
              ))}
            </div>
          </div>
        </motion.div>

      </div>
    </footer>
  );
}

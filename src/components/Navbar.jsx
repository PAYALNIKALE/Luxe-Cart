"use client";

import { useState, useRef } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  FiSearch,
  FiHeart,
  FiUser,
  FiMenu,
  FiX,
  FiShoppingCart,
} from "react-icons/fi";
import { IoChevronDown } from "react-icons/io5";


export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [womenOpen, setWomenOpen] = useState(false);
  const [menOpen, setMenOpen] = useState(false);
  const [kidsOpen, setKidsOpen] = useState(false);
  const [electronicsOpen, setElectronicsOpen] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);

  const searchRefDesktop = useRef(null);
  const searchRefMobile = useRef(null);

  const cartCount = 2;

  return (
    <>
      {/* ================= HEADER ================= */}
      <header className="w-full sticky top-0 z-50 backdrop-blur-xl bg-[#3A2218]/90 border-b border-[#e0ccb3] shadow-sm">
        <nav className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between text-[#c5b6ad]">

          {/* LOGO */}
          <Link
            href="/"
            className="font-cinzel text-2xl font-bold tracking-widest text-[#cdb09d]"
          >
            LUXE CART
          </Link>

          {/* ================= DESKTOP MENU ================= */}
          <div className="hidden md:flex items-center gap-10 font-playfair text-lg cursor-pointer">

            {/* WOMEN */}
            <Dropdown
              label="Women"
              open={womenOpen}
              setOpen={setWomenOpen}
              closeOthers={() => {
                setMenOpen(false);
                setKidsOpen(false);
                setElectronicsOpen(false);
              }}
              items={[
                "T-Shirts",
                "Tops",
                "Dress",
                "Ethnic Dress",
                "Kurta Sets",
                "Saree",
                "Sandals",
                "Beauty Accessories",
              ]}
              path="women"
            />

            {/* MEN */}
            <Dropdown
              label="Men"
              open={menOpen}
              setOpen={setMenOpen}
              closeOthers={() => {
                setWomenOpen(false);
                setKidsOpen(false);
                setElectronicsOpen(false);
              }}
              items={[
                "T-Shirts",
                "Shirts",
                "Kurtas",
                "Sandals",
                "Beauty Accessories",
              ]}
              path="men"
            />

            {/* KIDS */}
            <Dropdown
              label="Kids"
              open={kidsOpen}
              setOpen={setKidsOpen}
              closeOthers={() => {
                setWomenOpen(false);
                setMenOpen(false);
                setElectronicsOpen(false);
              }}
              items={[
                "T-Shirts",
                "Tops",
                "Dress",
                "Pants",
                "Sandals",
                "Bags",
              ]}
              path="kids"
            />

            {/* ELECTRONICS */}
            <Dropdown
              label="Electronics"
              open={electronicsOpen}
              setOpen={setElectronicsOpen}
              closeOthers={() => {
                setWomenOpen(false);
                setMenOpen(false);
                setKidsOpen(false);
              }}
              items={[
                "Mobiles",
                "Tablets",
                "Headphones",
                "Smart Watches",
              ]}
              path="electronics"
            />
          </div>

          {/* ================= DESKTOP ICONS ================= */}
          <div className="hidden md:flex items-center gap-5">

            {/* SEARCH */}
            <div
              onClick={() => searchRefDesktop.current?.focus()}
              className="flex items-center bg-[#FBF8F3] px-4 py-2 rounded-full border cursor-text"
            >
              <FiSearch />
              <input
                ref={searchRefDesktop}
                className="bg-transparent outline-none px-2 text-sm w-40 text-[#3A2218]"
                placeholder="Search..."
              />
            </div>

            <Link href="/wishlist"><FiHeart className="text-xl" /></Link>

            <div onClick={() => setCartOpen(true)} className="relative cursor-pointer">
              <FiShoppingCart className="text-xl" />
              {cartCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-[#C2A26D] text-white text-[10px] w-5 h-5 rounded-full flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </div>

            <Link href="/login"><FiUser className="text-xl" /></Link>
          </div>

          {/* MOBILE MENU */}
          <button className="md:hidden text-2xl" onClick={() => setMobileOpen(true)}>
            <FiMenu />
          </button>
        </nav>
      </header>

      {/* ================= MOBILE DRAWER ================= */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            className="fixed inset-0 bg-[#3A2218] z-50 p-5"
          >
            {/* TOP */}
            <div className="flex justify-between mb-6">
              <span className="font-cinzel text-xl">LUXE CART</span>
              <FiX className="text-2xl" onClick={() => setMobileOpen(false)} />
            </div>

            {/* SEARCH */}
            <div
              onClick={() => searchRefMobile.current?.focus()}
              className="flex items-center bg-[#FBF8F3] px-4 py-3 rounded-full mb-6 cursor-text"
            >
              <FiSearch />
              <input
                ref={searchRefMobile}
                className="bg-transparent outline-none px-2 text-sm w-full text-[#3A2218]"
                placeholder="Search..."
              />
            </div>

            {/* MOBILE MENUS */}
            <MobileDropdown label="Women" items={[
              "T-Shirts","Tops","Dress","Ethnic Dress","Kurta Sets","Saree","Sandals","Beauty Accessories"
            ]} path="women" />

            <MobileDropdown label="Men" items={[
              "T-Shirts","Shirts","Kurtas","Sandals","Beauty Accessories"
            ]} path="men" />

            <MobileDropdown label="Kids" items={[
              "T-Shirts","Tops","Dress","Pants","Sandals","Bags"
            ]} path="kids" />

            <MobileDropdown label="Electronics" items={[
              "Mobiles","Tablets","Headphones","Smart Watches"
            ]} path="electronics" />
        
        <div className="sticky bottom-0 mt-120 pt-6 pb-4 border-t border-[#cdb09d] bg-[#3A2218]/95 backdrop-blur flex justify-around z-50">
  
          {/* LOGIN */}
        <Link href="/login">
          <motion.div
            whileHover={{
            scale: 1.2,
            boxShadow: "0 0 18px rgba(194,162,109,0.8)",
          }}
            whileTap={{ scale: 0.95 }}
            className="p-3 rounded-full cursor-pointer">
          <FiUser className="text-2xl text-[#f3e6d6]" />
         </motion.div>
        </Link>

          {/* WISHLIST */}
        <Link href="/wishlist">
          <motion.div
            whileHover={{
            scale: 1.2,
            boxShadow: "0 0 18px rgba(194,162,109,0.8)",
             }}
            whileTap={{ scale: 0.95 }}
            className="p-3 rounded-full cursor-pointer">
        <FiHeart className="text-2xl text-[#f3e6d6]" />
    </motion.div>
  </Link>

        {/* CART */}
      <Link href="/cart">
        <motion.div
          whileHover={{
          scale: 1.2,
          boxShadow: "0 0 18px rgba(194,162,109,0.9)",
        }}
          whileTap={{ scale: 0.95 }}
          className="relative p-3 rounded-full cursor-pointer">
      <FiShoppingCart className="text-2xl text-[#f3e6d6]" />

      <span
        className="
          absolute -top-1 -right-1
          bg-[#C2A26D] text-white
          text-[10px]
          w-5 h-5 rounded-full
          flex items-center justify-center
        "
      >
        {cartCount}
      </span>
    </motion.div>
  </Link>
</div>


          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

/* ================= REUSABLE DROPDOWNS ================= */

function Dropdown({ label, open, setOpen, closeOthers, items, path }) {
  return (
    <div className="relative">
      <button
        onClick={() => {
          setOpen(!open);
          closeOthers();
        }}
        className="flex items-center gap-1"
      >
        {label} <IoChevronDown />
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            className="absolute top-full left-0 mt-4 w-[480px] bg-[#FBF8F3] p-6 grid grid-cols-2 gap-3 rounded-2xl shadow-xl"
          >
            {items.map(item => (
              <Link
                key={item}
                href={`/${path}/${item.toLowerCase().replace(/\s+/g, "-")}`}
                className="px-4 py-2 rounded-lg hover:bg-[#F1E6D8] text-[#3A2218]"
              >
                {item}
              </Link>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function MobileDropdown({ label, items, path }) {
  const [open, setOpen] = useState(false);

  return (
    <div className="mb-4">
      <button onClick={() => setOpen(!open)} className="flex justify-between w-full">
        {label} <IoChevronDown />
      </button>

      <AnimatePresence>
        {open && (
          <motion.div className="ml-4 mt-2 space-y-2">
            {items.map(item => (
              <Link
                key={item}
                href={`/${path}/${item.toLowerCase().replace(/\s+/g, "-")}`}
                className="block"
              >
                {item}
              </Link>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

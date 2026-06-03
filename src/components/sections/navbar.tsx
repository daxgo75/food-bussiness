"use client";

import { motion } from "framer-motion";

import { business, navItems } from "@/data/site";
import { getWhatsappUrl } from "@/lib/whatsapp";

export default function Navbar() {
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-[#eadfcf]/80 bg-[#fffaf2]/88 backdrop-blur-xl">
      <nav className="mx-auto flex h-20 max-w-7xl items-center justify-between px-5 sm:px-8 lg:px-10">
        <a href="#beranda" className="flex items-center gap-3">
          <span className="grid h-11 w-11 place-items-center rounded-2xl bg-[#d99a23] text-lg font-bold text-white shadow-sm">
            P
          </span>
          <span className="text-xl font-bold tracking-[0.18em] text-[#2d241c]">
            {business.name}
          </span>
        </a>
        <div className="hidden items-center gap-7 text-sm font-medium text-[#665b50] lg:flex">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="transition hover:text-[#d99a23]"
            >
              {item.label}
            </a>
          ))}
        </div>
        <motion.a
          href={getWhatsappUrl()}
          target="_blank"
          rel="noreferrer"
          className="rounded-full bg-[#2f6f45] px-5 py-3 text-sm font-semibold text-white shadow-[0_14px_35px_rgba(47,111,69,0.22)] transition hover:bg-[#285f3b]"
          whileHover={{ y: -2, scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
        >
          Pesan Sekarang
        </motion.a>
      </nav>
    </header>
  );
}

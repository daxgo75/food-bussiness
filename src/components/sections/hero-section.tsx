"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { hero } from "@/data/site";
import { getWhatsappUrl } from "@/lib/whatsapp";

export default function HeroSection() {
  return (
    <section
      id="beranda"
      className="relative mx-auto grid min-h-screen max-w-7xl items-center gap-12 px-5 pb-20 pt-32 sm:px-8 lg:grid-cols-[1.02fr_0.98fr] lg:px-10"
    >
      <div className="absolute left-1/2 top-24 -z-0 h-72 w-72 rounded-full bg-[#f3c66d]/25 blur-3xl" />
      <motion.div
        className="relative z-10 max-w-3xl"
        initial={{ opacity: 0, y: 34 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: "easeOut" }}
      >
        <p className="mb-5 inline-flex rounded-full border border-[#eadfcf] bg-white/72 px-4 py-2 text-sm font-semibold text-[#5f8f66] shadow-sm">
          {hero.eyebrow}
        </p>
        <div className="mb-5 flex flex-wrap items-center gap-3">
        </div>
        <h1 className="text-4xl font-semibold leading-tight tracking-tight text-[#241c15] sm:text-5xl lg:text-6xl">
          {hero.title}
        </h1>
        <p className="mt-6 max-w-2xl text-lg leading-8 text-[#6d6257]">
          {hero.description}
        </p>
        <div className="mt-9 flex flex-col gap-4 sm:flex-row">
          <motion.a
            href={getWhatsappUrl()}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center justify-center rounded-full bg-[#d99a23] px-7 py-4 text-base font-semibold text-white shadow-[0_18px_38px_rgba(217,154,35,0.28)] transition hover:bg-[#c98917]"
            whileHover={{ y: -3 }}
            whileTap={{ scale: 0.98 }}
          >
            {hero.primaryCta}
          </motion.a>
          <motion.a
            href="#menu"
            className="inline-flex items-center justify-center rounded-full border border-[#dccdbb] bg-white/72 px-7 py-4 text-base font-semibold text-[#2d241c] transition hover:border-[#d99a23] hover:text-[#d99a23]"
            whileHover={{ y: -3 }}
            whileTap={{ scale: 0.98 }}
          >
            {hero.secondaryCta}
          </motion.a>
        </div>
      </motion.div>

      <motion.div
        className="relative z-10"
        initial={{ opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.75, ease: "easeOut", delay: 0.1 }}
      >
        <div className="relative aspect-[4/5] overflow-hidden rounded-[32px] bg-white shadow-[0_28px_80px_rgba(90,65,33,0.18)] sm:aspect-[5/4] lg:aspect-[4/5]">
          <Image
            src={hero.image}
            alt={hero.imageAlt}
            fill
            priority
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="object-cover"
          />
        </div>
        <div className="absolute -bottom-6 left-5 rounded-3xl bg-white px-5 py-4 shadow-[0_18px_45px_rgba(90,65,33,0.16)]">
          <p className="text-sm font-semibold text-[#5f8f66]">
            {hero.highlightLabel}
          </p>
          <p className="mt-1 text-lg font-bold text-[#2d241c]">
            {hero.highlightTitle}
          </p>
        </div>
      </motion.div>
    </section>
  );
}

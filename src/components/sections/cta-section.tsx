"use client";

import { motion } from "framer-motion";

import { cta } from "@/data/site";
import { fadeIn } from "@/lib/motion";
import { getWhatsappUrl } from "@/lib/whatsapp";

export default function CtaSection() {
  return (
    <section className="bg-[#2f6f45] py-20 text-white">
      <motion.div
        className="mx-auto max-w-4xl px-5 text-center sm:px-8"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.35 }}
        variants={fadeIn}
        transition={{ duration: 0.6 }}
      >
        <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">
          {cta.title}
        </h2>
        <p className="mx-auto mt-4 max-w-2xl text-base leading-7 text-white/82">
          {cta.description}
        </p>
        <motion.a
          href={getWhatsappUrl()}
          target="_blank"
          rel="noreferrer"
          className="mt-8 inline-flex rounded-full bg-[#f4c76c] px-8 py-4 text-base font-bold text-[#2d241c] shadow-[0_18px_45px_rgba(0,0,0,0.18)] transition hover:bg-white"
          whileHover={{ y: -3, scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
        >
          {cta.buttonLabel}
        </motion.a>
      </motion.div>
    </section>
  );
}

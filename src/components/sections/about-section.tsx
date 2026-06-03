"use client";

import Image from "next/image";
import { motion } from "framer-motion";

import { about } from "@/data/site";
import { fadeIn } from "@/lib/motion";

export default function AboutSection() {
  return (
    <section id="tentang" className="bg-white py-24">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 sm:px-8 lg:grid-cols-2 lg:px-10">
        <motion.div
          className="relative aspect-[4/3] overflow-hidden rounded-[30px] shadow-[0_24px_70px_rgba(90,65,33,0.16)]"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.35 }}
          variants={fadeIn}
          transition={{ duration: 0.65 }}
        >
          <Image
            src={about.image}
            alt={about.imageAlt}
            fill
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="object-cover"
          />
        </motion.div>
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.35 }}
          variants={fadeIn}
          transition={{ duration: 0.65, delay: 0.08 }}
        >
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.22em] text-[#5f8f66]">
            {about.eyebrow}
          </p>
          <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">
            {about.title}
          </h2>
          {about.paragraphs.map((paragraph) => (
            <p key={paragraph} className="mt-5 text-base leading-8 text-[#6d6257]">
              {paragraph}
            </p>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

"use client";

import { motion } from "framer-motion";

import { fadeIn } from "@/lib/motion";

type SectionHeaderProps = {
  eyebrow: string;
  title: string;
  description: string;
};

export default function SectionHeader({
  eyebrow,
  title,
  description,
}: SectionHeaderProps) {
  return (
    <motion.div
      className="mx-auto mb-10 max-w-2xl text-center"
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.3 }}
      variants={fadeIn}
      transition={{ duration: 0.6, ease: "easeOut" }}
    >
      <p className="mb-3 text-sm font-semibold uppercase tracking-[0.22em] text-[#5f8f66]">
        {eyebrow}
      </p>
      <h2 className="text-3xl font-semibold tracking-tight text-[#2d241c] sm:text-4xl">
        {title}
      </h2>
      <p className="mt-4 text-base leading-7 text-[#6d6257]">{description}</p>
    </motion.div>
  );
}

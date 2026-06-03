"use client";

import { motion } from "framer-motion";

import SectionHeader from "@/components/ui/section-header";
import { benefits, sectionCopy } from "@/data/site";
import { fadeIn } from "@/lib/motion";

export default function BenefitsSection() {
  return (
    <section className="bg-white py-20">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <SectionHeader {...sectionCopy.benefits} />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {benefits.map((benefit, index) => (
            <motion.div
              key={benefit}
              className="rounded-3xl border border-[#efe5d7] bg-[#fffaf2] p-5 shadow-sm"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.35 }}
              variants={fadeIn}
              transition={{ duration: 0.55, delay: index * 0.06 }}
            >
              <span className="mb-5 grid h-10 w-10 place-items-center rounded-2xl bg-[#f6d58b] text-sm font-bold text-[#7b4f07]">
                0{index + 1}
              </span>
              <h3 className="text-lg font-semibold leading-snug">{benefit}</h3>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

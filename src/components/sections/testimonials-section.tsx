"use client";

import { motion } from "framer-motion";

import SectionHeader from "@/components/ui/section-header";
import { sectionCopy, testimonials } from "@/data/site";
import { fadeIn } from "@/lib/motion";

export default function TestimonialsSection() {
  return (
    <section id="testimoni" className="py-24">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <SectionHeader {...sectionCopy.testimonials} />
        <div className="grid gap-6 md:grid-cols-3">
          {testimonials.map((testimonial, index) => (
            <motion.figure
              key={testimonial.name}
              className="rounded-[28px] border border-[#eadfcf] bg-white p-7 shadow-sm"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.3 }}
              variants={fadeIn}
              transition={{ duration: 0.55, delay: index * 0.08 }}
            >
              <blockquote className="text-base leading-7 text-[#5d5349]">
                &quot;{testimonial.text}&quot;
              </blockquote>
              <figcaption className="mt-6 font-semibold text-[#2d241c]">
                {testimonial.name}
              </figcaption>
            </motion.figure>
          ))}
        </div>
      </div>
    </section>
  );
}

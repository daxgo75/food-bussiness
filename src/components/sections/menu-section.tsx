"use client";

import Image from "next/image";
import { motion } from "framer-motion";

import SectionHeader from "@/components/ui/section-header";
import { menuItems, sectionCopy } from "@/data/site";
import { fadeIn } from "@/lib/motion";
import { getWhatsappUrl } from "@/lib/whatsapp";

export default function MenuSection() {
  return (
    <section id="menu" className="py-24">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <SectionHeader {...sectionCopy.menu} />
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {menuItems.map((item, index) => (
            <motion.article
              key={item.name}
              className="group overflow-hidden rounded-[28px] border border-[#eadfcf] bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-[0_22px_55px_rgba(90,65,33,0.14)]"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.25 }}
              variants={fadeIn}
              transition={{ duration: 0.55, delay: index * 0.06 }}
            >
              <div className="relative aspect-[4/3] overflow-hidden">
                <Image
                  src={item.image}
                  alt={item.alt}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  className="object-cover transition duration-500 group-hover:scale-105"
                />
              </div>
              <div className="p-6">
                <h3 className="text-xl font-semibold">{item.name}</h3>
                <p className="mt-3 min-h-24 text-sm leading-6 text-[#6d6257]">
                  {item.description}
                </p>
                <a
                  href={getWhatsappUrl(`Halo PAWONQU, saya ingin pesan ${item.name}.`)}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-5 inline-flex rounded-full bg-[#fff3d8] px-5 py-3 text-sm font-semibold text-[#9d6811] transition hover:bg-[#d99a23] hover:text-white"
                >
                  Pesan menu ini
                </a>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}

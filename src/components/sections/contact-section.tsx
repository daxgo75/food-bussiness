"use client";

import { motion } from "framer-motion";
import { business } from "@/data/site";
import { fadeIn } from "@/lib/motion";
import { getWhatsappUrl } from "@/lib/whatsapp";

export default function ContactSection() {
  return (
    <section id="kontak" className="bg-white py-24">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 sm:px-8 lg:grid-cols-[0.8fr_1.2fr] lg:px-10">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.35 }}
          variants={fadeIn}
          transition={{ duration: 0.6 }}
        >
          <p className="mb-3 text-lg font-semibold uppercase tracking-[0.22em] text-[#5f8f66]">
            Kontak
          </p>
          <div className="mt-8 space-y-5 text-[#5d5349]">
            <p>
              <span className="font-semibold text-[#2d241c]">WhatsApp:</span>{" "}
              <a className="hover:text-[#d99a23]" href={getWhatsappUrl()}>
                {business.phoneDisplay}
              </a>
            </p>
            <p>
              <span className="font-semibold text-[#2d241c]">Instagram:</span>{" "}
              <a
                className="hover:text-[#d99a23]"
                href={business.instagram.url}
                target="_blank"
                rel="noreferrer"
              >
                {business.instagram.label}
              </a>
            </p>
            <p>
              <span className="font-semibold text-[#2d241c]">Alamat:</span>{" "}
              {business.address.display}
            </p>
          </div>
        </motion.div>
        <motion.div
          className="overflow-hidden rounded-[28px] border border-[#eadfcf] shadow-sm"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.25 }}
          variants={fadeIn}
          transition={{ duration: 0.6, delay: 0.08 }}
        >
          <iframe
            title={`Lokasi ${business.name} di Google Maps`}
            src={business.mapsEmbedUrl}
            className="h-[360px] w-full border-0"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </motion.div>
      </div>
    </section>
  );
}

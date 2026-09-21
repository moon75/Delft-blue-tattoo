"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { useLocale } from "@/lib/i18n";
import img1 from "@/src/assets/images/stock-1.jpg";
import img2 from "@/src/assets/images/stock-2.jpg";
import img3 from "@/src/assets/images/stock-3.jpg";
import img4 from "@/src/assets/images/stock-4.jpg";
import img5 from "@/src/assets/images/stock-5.jpg";
import img6 from "@/src/assets/images/stock-6.jpg";

const ease = [0.22, 1, 0.36, 1] as const;
const gallery = [img1, img2, img3, img4, img5, img6];

export default function PaintingDelftBluePage() {
  const { t } = useLocale();

  return (
    <section className="bg-bone">
      <div className="max-w-4xl mx-auto px-6 py-16 md:py-24">
        <motion.h1
          className="text-sage leading-none"
          style={{ fontFamily: "var(--font-androgy), serif", fontWeight: "normal", fontSize: "clamp(3rem, 7vw, 5rem)" }}
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease }}
        >
          {t("painting.heading")}
        </motion.h1>
        <div className="mt-3 h-px w-20 bg-sage/30" />

        <div className="mt-10 space-y-5 text-ink/80 text-base md:text-[17px] leading-relaxed font-sans">
          <p>{t("painting.p1")}</p>
          <p>{t("painting.p2")}</p>
          <p>{t("painting.p3")}</p>
        </div>

        <div className="mt-12 grid grid-cols-2 md:grid-cols-3 gap-4">
          {gallery.map((img, i) => (
            <motion.div
              key={i}
              className="relative aspect-[3/4] overflow-hidden rounded-2xl shadow-soft"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, ease, delay: (i % 3) * 0.1 }}
            >
              <Image src={img} alt="Placeholder image" fill className="object-cover" sizes="(max-width: 768px) 50vw, 33vw" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

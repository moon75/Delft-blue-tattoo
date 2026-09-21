"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { useLocale } from "@/lib/i18n";
import { contact } from "@/lib/contact";
import flashPlaceholder from "@/src/assets/images/logo-placeholder.png";

const ease = [0.22, 1, 0.36, 1] as const;

export default function FlashPage() {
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
          {t("flash.heading")}
        </motion.h1>
        <div className="mt-3 h-px w-20 bg-sage/30" />

        <div className="mt-10 space-y-5 text-ink/90 text-base md:text-[17px] leading-relaxed font-sans">
          <p>{t("flash.p1")}</p>
          <p>{t("flash.p2")}</p>
          <p>{t("flash.p3")}</p>
          <p className="bg-white border border-sage/15 rounded-xl p-5 md:p-6 text-ink/90">
            <strong className="font-semibold text-sage">{t("flash.warningLabel")}</strong>
            {t("flash.warning")}
          </p>
        </div>

        <div className="mt-8">
          <a
            href={contact.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block bg-sage text-white text-[11px] tracking-[0.28em] uppercase px-8 py-3.5 rounded-md hover:bg-sage-dark transition-colors"
          >
            {t("cta.whatsappLong")}
          </a>
        </div>

        {/* Flash designs — placeholders until the designs are supplied */}
        <div className="mt-12 grid grid-cols-2 md:grid-cols-3 gap-4">
          {Array.from({ length: 6 }).map((_, i) => (
            <motion.div
              key={i}
              className="relative aspect-square overflow-hidden rounded-2xl shadow-soft bg-white"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, ease, delay: (i % 3) * 0.1 }}
            >
              <Image src={flashPlaceholder} alt="Flash design placeholder" fill className="object-cover" sizes="(max-width: 768px) 50vw, 33vw" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

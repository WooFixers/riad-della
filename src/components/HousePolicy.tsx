"use client";

import { motion } from "framer-motion";
import { useTranslations } from "next-intl";
import { WineOff } from "lucide-react";

const HousePolicy = () => {
  const t = useTranslations("HousePolicy");

  return (
    <section id="house-policy" className="py-16 lg:py-20">
      <div className="max-w-3xl mx-auto px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5, ease: [0.4, 0, 0.2, 1] as const }}
          className="bg-card border border-border rounded-2xl p-8 lg:p-10 shadow-sm flex flex-col sm:flex-row items-center sm:items-start gap-6 text-center sm:text-left"
        >
          <div className="shrink-0 w-12 h-12 rounded-full bg-primary/10 text-primary flex items-center justify-center">
            <WineOff className="w-6 h-6" strokeWidth={1.75} />
          </div>
          <div>
            <p className="font-sourcesans text-xs uppercase tracking-[0.15em] text-muted-foreground mb-2">
              {t("eyebrow")}
            </p>
            <h3 className="font-lora text-xl lg:text-2xl font-medium text-foreground leading-snug mb-2">
              {t("heading")}
            </h3>
            <p className="font-sourcesans text-base text-muted-foreground leading-[1.7]">
              {t("description")}
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default HousePolicy;

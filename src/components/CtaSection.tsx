"use client";

import { motion } from "framer-motion";
import { useTranslations } from "next-intl";
import { Button } from "@/components/ui/button";
import { Link } from "@/lib/navigation";
import { BOOKING_ENGINE_URL } from "@/lib/constants";

const CtaSection = () => {
  const t = useTranslations("CtaSection");

  return (
    <section className="py-24 lg:py-32">
      <div className="max-w-3xl mx-auto px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5, ease: [0.4, 0, 0.2, 1] }}
        >
          <h2
            className="font-lora font-medium text-foreground leading-[1.2] tracking-tight"
            style={{ fontSize: "clamp(2rem, 5vw, 3rem)" }}
          >
            {t("heading")}
          </h2>
          <p className="font-sourcesans text-lg text-muted-foreground mt-4 max-w-xl mx-auto leading-[1.7]">
            {t("subheading")}
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-10">
            <Button variant="default" size="lg" asChild>
              <a href={BOOKING_ENGINE_URL} target="_blank" rel="noopener noreferrer">
                {t("checkAvailability")}
              </a>
            </Button>
            <Button variant="outline" size="lg" asChild>
              <Link href="/contact">
                {t("contactUs")}
              </Link>
            </Button>
          </div>
          <p className="font-sourcesans text-sm text-muted-foreground mt-6">
            {t("emailPrefix")}{" "}
            <a href="mailto:contact@riaddella.com" className="text-primary hover:text-primary/80 transition-colors">
              contact@riaddella.com
            </a>
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default CtaSection;

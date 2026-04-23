"use client";

import { useTranslations } from "next-intl";
import { motion } from "framer-motion";

export default function AboutPage() {
  const t = useTranslations("about");

  const mvvp = [
    { label: t("purpose_label"), text: t("purpose"), accent: true },
    { label: t("mission_label"), text: t("mission"), accent: false },
    { label: t("vision_label"), text: t("vision"), accent: false },
  ];

  return (
    <div className="min-h-screen pt-24 pb-32 px-6">
      <div className="max-w-3xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="text-center mb-24"
        >
          <p className="font-sans text-xs tracking-[0.4em] text-towa-gold uppercase mb-4">TOWA</p>
          <h1 className="font-serif text-4xl md:text-5xl tracking-widest text-towa-ink">
            {t("title")}
          </h1>
        </motion.div>

        {/* MVVP Cards */}
        <div className="space-y-8 mb-24">
          {mvvp.map((item, i) => (
            <motion.div
              key={item.label}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: i * 0.15 }}
              className={`p-8 border-l-2 ${item.accent ? "border-towa-gold bg-towa-mist" : "border-towa-mist-dark bg-transparent"}`}
            >
              <p className="font-sans text-xs tracking-[0.4em] text-towa-gold uppercase mb-3">
                {item.label}
              </p>
              <p className="font-serif text-lg md:text-xl text-towa-ink leading-loose">
                {item.text}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Organization structure */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center space-y-6"
        >
          <h2 className="font-serif text-2xl tracking-widest text-towa-ink mb-8">組織</h2>

          {/* Umbrella diagram */}
          <div className="relative flex flex-col items-center gap-0">
            {/* Parent */}
            <div className="px-8 py-4 border border-towa-ink/20 bg-towa-mist w-full max-w-xs">
              <p className="font-sans text-xs tracking-widest text-towa-ink/50 mb-1">{t("parent_label")}</p>
              <p className="font-serif text-sm tracking-wider">{t("parent")}</p>
            </div>
            {/* Connector */}
            <div className="w-px h-8 bg-towa-gold" />
            {/* Child */}
            <div className="px-8 py-4 border-2 border-towa-gold bg-towa-white w-full max-w-xs ring-glow">
              <p className="font-sans text-xs tracking-widest text-towa-gold mb-1">{t("org_label")}</p>
              <p className="font-serif text-sm tracking-wider">{t("org")}</p>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}

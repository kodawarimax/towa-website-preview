"use client";

import { useTranslations } from "next-intl";
import { motion } from "framer-motion";
import { TowaRingSVG } from "@/components/TowaRingSVG";

export default function PhilosophyPage() {
  const t = useTranslations("philosophy");

  const kotodamaLayers = [
    { label: t("kanji_label"), text: t("kanji"), icon: "漢" },
    { label: t("sound_label"), text: t("sound"), icon: "音" },
    { label: t("number_label"), text: t("number"), icon: "数" },
  ];

  const sages = [
    {
      name: t("kawahara_name"),
      title: t("kawahara_title"),
      quote: t("kawahara_quote"),
      initial: "川",
    },
    {
      name: t("osugi_name"),
      title: t("osugi_title"),
      quote: t("osugi_quote"),
      initial: "大",
    },
    {
      name: t("lina_name"),
      title: t("lina_title"),
      quote: t("lina_quote"),
      initial: "L",
    },
  ];

  return (
    <div className="min-h-screen pt-24 pb-32 px-6">
      <div className="max-w-4xl mx-auto">
        {/* Title */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="text-center mb-24"
        >
          <p className="font-sans text-xs tracking-[0.4em] text-towa-gold uppercase mb-4">PHILOSOPHY</p>
          <h1 className="font-serif text-4xl md:text-5xl tracking-widest text-towa-ink">
            {t("title")}
          </h1>
        </motion.div>

        {/* Kotodama section */}
        <section className="mb-32">
          <motion.h2
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="font-serif text-2xl tracking-widest text-center text-towa-ink mb-16"
          >
            {t("kotodama_title")}
          </motion.h2>

          {/* Ring diagram */}
          <div className="flex flex-col md:flex-row items-center gap-12">
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1 }}
              className="w-48 h-48 flex-shrink-0"
            >
              <TowaRingSVG />
            </motion.div>

            <div className="flex-1 space-y-6">
              {kotodamaLayers.map((layer, i) => (
                <motion.div
                  key={layer.label}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.7, delay: i * 0.15 }}
                  className="flex gap-4 items-start"
                >
                  <div className="w-10 h-10 flex-shrink-0 border border-towa-gold flex items-center justify-center">
                    <span className="font-serif text-sm text-towa-gold">{layer.icon}</span>
                  </div>
                  <div>
                    <p className="font-sans text-xs tracking-[0.3em] text-towa-gold uppercase mb-1">
                      {layer.label}
                    </p>
                    <p className="font-sans text-sm md:text-base text-towa-ink/80 leading-relaxed">
                      {layer.text}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Three sages */}
        <section>
          <motion.h2
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="font-serif text-2xl tracking-widest text-center text-towa-ink mb-16"
          >
            {t("voices_title")}
          </motion.h2>

          <div className="grid md:grid-cols-3 gap-8">
            {sages.map((sage, i) => (
              <motion.div
                key={sage.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: i * 0.2 }}
                className="flex flex-col gap-4 p-6 bg-towa-mist border border-towa-mist-dark"
              >
                {/* Avatar */}
                <div className="w-12 h-12 border border-towa-gold flex items-center justify-center">
                  <span className="font-serif text-lg text-towa-gold">{sage.initial}</span>
                </div>

                {/* Quote */}
                <blockquote className="font-serif text-sm text-towa-ink leading-relaxed flex-1 italic">
                  {sage.quote}
                </blockquote>

                {/* Attribution */}
                <div className="border-t border-towa-mist-dark pt-4">
                  <p className="font-serif text-sm tracking-wider text-towa-ink">{sage.name}</p>
                  <p className="font-sans text-xs tracking-wider text-towa-ink/50 mt-1">{sage.title}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}

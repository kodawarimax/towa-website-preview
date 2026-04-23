"use client";

import { useTranslations } from "next-intl";
import { motion } from "framer-motion";
import { useState } from "react";
import { TowaRingSVG } from "@/components/TowaRingSVG";

export default function HomePage() {
  const t = useTranslations();
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    console.log("waitlist email:", email);
    setSubmitted(true);
  }

  return (
    <div className="min-h-screen flex flex-col">
      {/* Hero */}
      <section className="relative min-h-screen flex flex-col items-center justify-center px-6 pt-20 overflow-hidden bg-towa-white">
        {/* Background ring */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <div className="w-[600px] h-[600px] md:w-[900px] md:h-[900px] opacity-5">
            <TowaRingSVG />
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, ease: "easeOut" }}
          className="relative z-10 text-center max-w-3xl mx-auto"
        >
          {/* Ring mark */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.5, delay: 0.2 }}
            className="flex justify-center mb-10"
          >
            <div className="w-20 h-20">
              <TowaRingSVG />
            </div>
          </motion.div>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5, duration: 1 }}
            className="font-sans text-sm tracking-[0.3em] text-towa-gold uppercase mb-4"
          >
            {t("hero.subtitle")}
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7, duration: 1 }}
            className="font-serif text-5xl md:text-7xl tracking-widest text-towa-ink mb-6"
          >
            {t("hero.tagline")}
          </motion.h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1, duration: 1 }}
            className="font-serif text-lg md:text-xl text-towa-ink/60 tracking-wider leading-relaxed mb-12"
          >
            {t("hero.declaration")}
          </motion.p>

          {/* Waitlist form */}
          {!submitted ? (
            <motion.form
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.3, duration: 0.8 }}
              onSubmit={handleSubmit}
              className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto"
            >
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder={t("waitlist.placeholder")}
                className="flex-1 px-4 py-3 border border-towa-mist-dark rounded-none font-sans text-sm tracking-wider bg-transparent focus:outline-none focus:border-towa-gold transition-colors"
              />
              <button
                type="submit"
                className="px-8 py-3 bg-towa-ink text-towa-white font-sans text-sm tracking-[0.2em] hover:bg-towa-gold transition-colors"
              >
                {t("waitlist.button")}
              </button>
            </motion.form>
          ) : (
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="font-serif text-towa-gold tracking-wider"
            >
              {t("waitlist.success")}
            </motion.p>
          )}
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2, duration: 1 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        >
          <span className="font-sans text-xs tracking-[0.3em] text-towa-ink/30">{t("hero.scroll")}</span>
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ repeat: Infinity, duration: 2 }}
            className="w-px h-8 bg-gradient-to-b from-towa-ink/30 to-transparent"
          />
        </motion.div>
      </section>

      {/* Purpose section */}
      <section className="py-32 px-6 bg-towa-mist">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className="max-w-2xl mx-auto text-center"
        >
          <p className="font-sans text-xs tracking-[0.4em] text-towa-gold uppercase mb-6">{t("purpose.title")}</p>
          <p className="font-serif text-xl md:text-2xl text-towa-ink leading-loose tracking-wide">
            {t("purpose.text")}
          </p>
        </motion.div>
      </section>
    </div>
  );
}

"use client";

import { useTranslations } from "next-intl";
import { motion } from "framer-motion";

export default function FamilyPage() {
  const t = useTranslations("family");

  // Layer 1: Corporations (法人群)
  const corporations = [
    {
      key: "kodawari",
      label: t("kodawari_label"),
      name: t("kodawari_name"),
      desc: t("kodawari_desc"),
      accent: "border-towa-gold bg-towa-white",
      textAccent: "text-towa-gold",
      span: "col-span-full",
    },
    {
      key: "towa",
      label: t("towa_label"),
      name: t("towa_name"),
      desc: t("towa_desc"),
      accent: "border-towa-vermilion/40 bg-towa-white",
      textAccent: "text-towa-vermilion",
      span: "",
    },
    {
      key: "himeguri",
      label: t("himeguri_label"),
      name: t("himeguri_name"),
      desc: t("himeguri_desc"),
      accent: "border-towa-indigo/30 bg-towa-white",
      textAccent: "text-towa-indigo",
      span: "",
    },
  ];

  // Layer 2: Business ventures (事業群)
  const businesses = [
    {
      key: "ec",
      label: t("ec_label"),
      name: t("ec_name"),
      desc: t("ec_desc"),
      accent: "border-towa-gold/30 bg-towa-mist",
      textAccent: "text-towa-gold",
      icon: "🛒",
    },
    {
      key: "aiclone",
      label: t("aiclone_label"),
      name: t("aiclone_name"),
      desc: t("aiclone_desc"),
      accent: "border-towa-indigo/30 bg-towa-mist",
      textAccent: "text-towa-indigo",
      icon: "🤖",
    },
    {
      key: "realestate",
      label: t("realestate_label"),
      name: t("realestate_name"),
      desc: t("realestate_desc"),
      accent: "border-towa-ink/20 bg-towa-mist",
      textAccent: "text-towa-ink",
      icon: "🏠",
    },
    {
      key: "tourism",
      label: t("tourism_label"),
      name: t("tourism_name"),
      desc: t("tourism_desc"),
      accent: "border-towa-vermilion/30 bg-towa-mist",
      textAccent: "text-towa-vermilion",
      icon: "⛩",
    },
  ];

  return (
    <div className="min-h-screen pt-24 pb-32 px-6">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="text-center mb-20"
        >
          <p className="font-sans text-xs tracking-[0.4em] text-towa-gold uppercase mb-4">
            FAMILY
          </p>
          <h1 className="font-serif text-4xl md:text-5xl tracking-widest text-towa-ink mb-4">
            {t("title")}
          </h1>
          <p className="font-sans text-sm tracking-wider text-towa-ink/50">
            {t("subtitle")}
          </p>
        </motion.div>

        {/* ─── Layer 1: Corporations ─── */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mb-6"
        >
          <p className="font-sans text-[10px] tracking-[0.35em] uppercase text-towa-gold mb-4">
            {t("layer_corporations")}
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
          {corporations.map((node, i) => (
            <motion.div
              key={node.key}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: i * 0.15 }}
              className={`border-2 p-6 ${node.accent} ${node.span}`}
            >
              <p
                className={`font-sans text-[10px] tracking-[0.3em] uppercase mb-2 ${node.textAccent}`}
              >
                {node.label}
              </p>
              <p className="font-serif text-lg tracking-wider text-towa-ink mb-2">
                {node.name}
              </p>
              <p className="font-sans text-xs text-towa-ink/60 leading-relaxed">
                {node.desc}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Connector: vertical line between layers */}
        <div className="flex justify-center my-8">
          <div className="flex flex-col items-center gap-1">
            <div className="w-px h-8 bg-towa-gold/40" />
            <div className="w-1.5 h-1.5 rounded-full bg-towa-gold/60" />
            <div className="w-px h-8 bg-towa-gold/40" />
          </div>
        </div>

        {/* ─── Layer 2: Businesses ─── */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mb-6"
        >
          <p className="font-sans text-[10px] tracking-[0.35em] uppercase text-towa-ink/50 mb-4">
            {t("layer_businesses")}
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {businesses.map((biz, i) => (
            <motion.div
              key={biz.key}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: i * 0.12 }}
              className={`border p-5 ${biz.accent} group hover:border-towa-gold/60 transition-colors duration-300`}
            >
              <div className="flex items-start gap-3">
                <span className="text-xl mt-0.5 opacity-70 group-hover:opacity-100 transition-opacity">
                  {biz.icon}
                </span>
                <div className="flex-1 min-w-0">
                  <p
                    className={`font-sans text-[10px] tracking-[0.3em] uppercase mb-1.5 ${biz.textAccent}`}
                  >
                    {biz.label}
                  </p>
                  <p className="font-serif text-base tracking-wider text-towa-ink mb-1.5">
                    {biz.name}
                  </p>
                  <p className="font-sans text-xs text-towa-ink/55 leading-relaxed">
                    {biz.desc}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Flame metaphor */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.5 }}
          className="text-center mt-24 space-y-4"
        >
          <div className="flex justify-center gap-3 text-3xl">
            <span>🕯</span>
            <span className="opacity-70">🕯</span>
            <span className="opacity-40">🕯</span>
          </div>
          <p className="font-serif text-sm text-towa-ink/40 tracking-widest italic">
            一つの炎が、次の炎を灯す
          </p>
        </motion.div>
      </div>
    </div>
  );
}

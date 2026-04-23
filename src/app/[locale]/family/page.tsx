"use client";

import { useTranslations } from "next-intl";
import { motion } from "framer-motion";

export default function FamilyPage() {
  const t = useTranslations("family");

  const nodes = [
    {
      key: "kodawari",
      label: t("kodawari_label"),
      name: t("kodawari_name"),
      desc: t("kodawari_desc"),
      tier: 0,
      color: "border-towa-ink/30 bg-towa-mist",
      textColor: "text-towa-ink",
    },
    {
      key: "towa",
      label: t("towa_label"),
      name: t("towa_name"),
      desc: t("towa_desc"),
      tier: 1,
      color: "border-towa-gold bg-towa-white",
      textColor: "text-towa-gold",
    },
    {
      key: "himeguri",
      label: t("himeguri_label"),
      name: t("himeguri_name"),
      desc: t("himeguri_desc"),
      tier: 2,
      color: "border-towa-ink/20 bg-towa-mist",
      textColor: "text-towa-ink",
    },
  ];

  return (
    <div className="min-h-screen pt-24 pb-32 px-6">
      <div className="max-w-2xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="text-center mb-16"
        >
          <p className="font-sans text-xs tracking-[0.4em] text-towa-gold uppercase mb-4">FAMILY</p>
          <h1 className="font-serif text-4xl md:text-5xl tracking-widest text-towa-ink mb-4">
            {t("title")}
          </h1>
          <p className="font-sans text-sm tracking-wider text-towa-ink/50">{t("subtitle")}</p>
        </motion.div>

        {/* Family tree */}
        <div className="flex flex-col items-center gap-0">
          {nodes.map((node, i) => (
            <div key={node.key} className="flex flex-col items-center w-full">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: i * 0.2 }}
                className={`w-full max-w-sm p-6 border-2 ${node.color}`}
                style={{ marginLeft: `${i * 2}rem` }}
              >
                <p className={`font-sans text-xs tracking-[0.3em] uppercase mb-2 ${node.textColor}`}>
                  {node.label}
                </p>
                <p className="font-serif text-lg tracking-wider text-towa-ink mb-2">{node.name}</p>
                <p className="font-sans text-xs text-towa-ink/60 leading-relaxed">{node.desc}</p>
              </motion.div>
              {i < nodes.length - 1 && (
                <div
                  className="w-px h-10 bg-towa-gold/50"
                  style={{ marginLeft: `${(i + 0.5) * 2}rem` }}
                />
              )}
            </div>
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

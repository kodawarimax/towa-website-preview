"use client";

import { useTranslations } from "next-intl";
import { motion } from "framer-motion";
import { useState } from "react";

export default function ContactPage() {
  const t = useTranslations("contact");
  const [form, setForm] = useState({ type: "join", name: "", email: "", message: "" });
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    console.log("contact form submission:", form);
    setSubmitted(true);
  }

  const types = [
    { value: "director", label: t("types.director") },
    { value: "join", label: t("types.join") },
    { value: "media", label: t("types.media") },
    { value: "other", label: t("types.other") },
  ];

  return (
    <div className="min-h-screen pt-24 pb-32 px-6">
      <div className="max-w-xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="text-center mb-16"
        >
          <p className="font-sans text-xs tracking-[0.4em] text-towa-gold uppercase mb-4">CONTACT</p>
          <h1 className="font-serif text-4xl md:text-5xl tracking-widest text-towa-ink mb-4">
            {t("title")}
          </h1>
          <p className="font-sans text-sm tracking-wider text-towa-ink/50">{t("subtitle")}</p>
        </motion.div>

        {!submitted ? (
          <motion.form
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            onSubmit={handleSubmit}
            className="space-y-6"
          >
            {/* Type selector */}
            <div>
              <label className="font-sans text-xs tracking-[0.3em] text-towa-ink/50 uppercase block mb-3">
                {t("type_label")}
              </label>
              <div className="flex flex-wrap gap-2">
                {types.map((type) => (
                  <button
                    key={type.value}
                    type="button"
                    onClick={() => setForm({ ...form, type: type.value })}
                    className={`px-4 py-2 font-sans text-xs tracking-wider border transition-colors ${
                      form.type === type.value
                        ? "border-towa-gold bg-towa-gold text-towa-white"
                        : "border-towa-mist-dark text-towa-ink/60 hover:border-towa-gold"
                    }`}
                  >
                    {type.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Name */}
            <div>
              <label className="font-sans text-xs tracking-[0.3em] text-towa-ink/50 uppercase block mb-2">
                {t("name_label")}
              </label>
              <input
                type="text"
                required
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                className="w-full px-4 py-3 border border-towa-mist-dark font-sans text-sm bg-transparent focus:outline-none focus:border-towa-gold transition-colors"
              />
            </div>

            {/* Email */}
            <div>
              <label className="font-sans text-xs tracking-[0.3em] text-towa-ink/50 uppercase block mb-2">
                {t("email_label")}
              </label>
              <input
                type="email"
                required
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                className="w-full px-4 py-3 border border-towa-mist-dark font-sans text-sm bg-transparent focus:outline-none focus:border-towa-gold transition-colors"
              />
            </div>

            {/* Message */}
            <div>
              <label className="font-sans text-xs tracking-[0.3em] text-towa-ink/50 uppercase block mb-2">
                {t("message_label")}
              </label>
              <textarea
                required
                rows={5}
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                className="w-full px-4 py-3 border border-towa-mist-dark font-sans text-sm bg-transparent focus:outline-none focus:border-towa-gold transition-colors resize-none"
              />
            </div>

            <button
              type="submit"
              className="w-full py-4 bg-towa-ink text-towa-white font-sans text-sm tracking-[0.3em] uppercase hover:bg-towa-gold transition-colors"
            >
              {t("submit")}
            </button>
          </motion.form>
        ) : (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-center py-16"
          >
            <div className="w-16 h-16 mx-auto mb-6">
              <svg viewBox="0 0 64 64" fill="none" className="w-full h-full">
                <circle cx="32" cy="32" r="30" stroke="#c9a84c" strokeWidth="1.5" />
                <circle cx="32" cy="32" r="6" fill="#c9a84c" />
              </svg>
            </div>
            <p className="font-serif text-xl text-towa-gold tracking-wider">{t("success")}</p>
          </motion.div>
        )}
      </div>
    </div>
  );
}

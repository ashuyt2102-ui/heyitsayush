"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Mail, Phone, MapPin } from "lucide-react";
import { contact, site } from "@/lib/data";

export default function Contact() {
  const [formData, setFormData] = useState<Record<string, string>>({});
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");

  const fields = contact.formFields;
  const serviceField = fields.find((field) => field.name === "service");
  const serviceOptions =
    serviceField && "options" in serviceField ? serviceField.options ?? [] : [];

  const validate = () => {
    const newErrors: Record<string, string> = {};
    fields.forEach((f) => {
      const value = (formData[f.name] ?? "").trim();
      if (f.required && !value) {
        newErrors[f.name] = `${f.label} is required.`;
      }
      if (f.name === "email" && value && !(value.includes("@") && value.includes("."))) {
        newErrors[f.name] = "Please enter a valid email address.";
      }
    });
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (name: string, value: string) => {
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prev) => { const next = { ...prev }; delete next[name]; return next; });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setStatus("submitting");
    // Simulate form submission. Replace this endpoint with your actual form handler.
    setTimeout(() => {
      setStatus("success");
    }, 1200);
  };

  return (
    <section id="contact" className="section overflow-hidden" data-lenis-prevent>
      <div className="max-w-6xl mx-auto px-6 lg:px-12 relative z-10">
        <div className="grid min-w-0 lg:grid-cols-2 gap-10 lg:gap-16 items-start">
          <div>
            <span className="section-label">05 — CONTACT</span>
            <motion.h2
              className="section-headline"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              {contact.headline}
            </motion.h2>
            <motion.p
              className="section-subhead"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              {contact.subhead}
            </motion.p>
            <div className="mt-12 space-y-8">
              {[
                { icon: <Mail className="w-5 h-5 text-champagne" />, label: "Email", value: site.email, href: `mailto:${site.email}` },
                { icon: <Phone className="w-5 h-5 text-champagne" />, label: "WhatsApp", value: "WhatsApp", href: site.whatsapp },
                { icon: <MapPin className="w-5 h-5 text-champagne" />, label: "Location", value: site.location, href: undefined },
              ].map((item, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: 0.3 + i * 0.1 }}
                  className="flex gap-4"
                >
                  <div className="flex-shrink-0 w-10 h-10 rounded-none border border-white/10 flex items-center justify-center">
                    {item.icon}
                  </div>
                  <div>
                    <span className="text-xs text-muted-grey/60 uppercase tracking-wider block mb-1">
                      {item.label}
                    </span>
                    {item.href ? (
                      <a
                        href={item.href}
                        target={item.href.startsWith("https://wa.me") ? "_blank" : undefined}
                        rel="noopener noreferrer"
                        className="text-sm text-off-white hover:text-champagne transition-colors underline underline-offset-4"
                      >
                        {item.value}
                      </a>
                    ) : (
                      <span className="text-sm text-off-white">{item.value}</span>
                    )}
                  </div>
                </motion.div>
              ))}
            </div>
            <div className="mt-10 flex gap-6">
              {Object.entries(site.social).map(([key, url]) => (
                <a
                  key={key}
                  href={url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Visit ${key.charAt(0).toUpperCase()}${key.slice(1)}`}
                  className="w-10 h-10 rounded-none border border-white/10 flex items-center justify-center hover:bg-white/5 hover:border-white/20 transition-all"
                >
                  <span className="text-off-white/60 text-sm">{key.charAt(0)}</span>
                </a>
              ))}
            </div>
          </div>

          <div>
            <motion.form
              onSubmit={handleSubmit}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="space-y-6"
            >
              {status === "success" ? (
                <div className="text-center py-12">
                  <div className="w-12 h-12 rounded-none border border-champagne flex items-center justify-center mx-auto mb-6 text-champagne">
                    <Mail className="w-6 h-6" />
                  </div>
                  <h3 className="text-2xl font-serif font-bold text-off-white mb-4">Message sent.</h3>
                  <p className="text-muted-grey">Thank you. I will get back to you within three business days.</p>
                  <button
                    onClick={() => {
                      setStatus("idle");
                      setFormData({});
                    }}
                    className="mt-8 text-xs font-semibold tracking-wider uppercase text-off-white hover:text-champagne transition-colors"
                  >
                    Send another message
                  </button>
                </div>
              ) : (
                <>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    {fields
                      .filter((f) => f.type === "text" || f.type === "email")
                      .map((f) => (
                        <div key={f.name} className="space-y-2">
                          <label className="text-[10px] uppercase tracking-wider font-semibold text-off-white/60 block">
                            {f.label}
                            {f.required && <span className="text-champagne ml-1">*</span>}
                          </label>
                          <input
                            name={f.name}
                            type={f.type}
                            value={formData[f.name] ?? ""}
                            onChange={(e) => handleChange(f.name, e.target.value)}
                            placeholder={f.placeholder}
                            className={`w-full bg-transparent border border-white/10 px-5 py-3.5 text-sm text-off-white placeholder-muted-grey/40 focus:border-champagne focus:outline-none transition-colors ${
                              errors[f.name] ? "border-red/50" : ""
                            }`}
                            required={f.required}
                          />
                          {errors[f.name] && (
                            <p className="text-[10px] text-red/60">{errors[f.name]}</p>
                          )}
                        </div>
                      ))}
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] uppercase tracking-wider font-semibold text-off-white/60 block">
                      {fields.find((f) => f.name === "service")?.label}
                      <span className="text-champagne ml-1">*</span>
                    </label>
                    <select
                      name="service"
                      value={formData.service ?? ""}
                      onChange={(e) => handleChange("service", e.target.value)}
                      className="w-full bg-transparent border border-white/10 px-5 py-3.5 text-sm text-off-white placeholder-muted-grey/40 focus:border-champagne focus:outline-none transition-colors appearance-none"
                    >
                      <option value="">{fields.find((f) => f.name === "service")?.placeholder}</option>
                      {serviceOptions.map((o) => (
                        <option key={o} value={o}>{o}</option>
                      ))}
                    </select>
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] uppercase tracking-wider font-semibold text-off-white/60 block">
                      {fields.find((f) => f.name === "details")?.label}
                      <span className="text-champagne ml-1">*</span>
                    </label>
                    <textarea
                      name="details"
                      value={formData.details ?? ""}
                      onChange={(e) => handleChange("details", e.target.value)}
                      placeholder={fields.find((f) => f.name === "details")?.placeholder}
                      rows={5}
                      className="w-full bg-transparent border border-white/10 px-5 py-3.5 text-sm text-off-white placeholder-muted-grey/40 focus:border-champagne focus:outline-none transition-colors"
                      required
                    />
                  </div>
                  <button
                    type="submit"
                    className="btn-primary w-full"
                    disabled={status === "submitting"}
                  >
                    {status === "submitting" ? "SENDING…" : contact.submitLabel}
                  </button>
                  <p className="text-[11px] text-muted-grey/60 tracking-wider uppercase">
                    {contact.note}
                  </p>
                </>
              )}
            </motion.form>
          </div>
        </div>
      </div>
    </section>
  );
}

import React, { useState } from "react";
import { Send, Instagram, Github, MapPin, CheckCircle2, MessageSquare } from "lucide-react";
import { socialLinks } from "../data/projects";

export default function ContactSection() {
  const [formData, setFormData] = useState({
    name: "",
    contact: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.message.trim()) return;
    setSubmitted(true);
    setFormData({ name: "", contact: "", message: "" });
    setTimeout(() => setSubmitted(false), 4500);
  };

  return (
    <section id="contact" className="py-24 bg-[#0D0D0D] border-t border-[#1C1C1C] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left Info & Social Cards */}
          <div className="lg:col-span-5 space-y-6">
            <div>
              <span className="font-mono text-xs uppercase tracking-[0.25em] text-[#FF5500] font-semibold">
                04 // Bog&apos;lanish
              </span>
              <h2 className="mt-2 text-3xl sm:text-5xl font-black text-white tracking-tight">
                Keling, birga <span className="text-[#FF5500]">zo&apos;r loyiha</span> quramiz!
              </h2>
              <p className="text-gray-400 mt-4 leading-relaxed">
                Yangi veb-sayt, landing page, web-ilova yoki hamkorlik bo&apos;yicha takliflaringiz
                bo&apos;lsa, menga istalgan vaqtda yozishingiz mumkin.
              </p>
            </div>

            {/* Social Cards */}
            <div className="space-y-3">
              <a
                href={socialLinks.telegram}
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-between p-4 rounded-2xl bg-[#121212] border border-[#262626] hover:border-[#FF5500] group transition-all"
              >
                <div className="flex items-center gap-3.5">
                  <div className="w-11 h-11 rounded-xl bg-[#FF5500]/15 text-[#FF5500] flex items-center justify-center group-hover:bg-[#FF5500] group-hover:text-white transition-colors">
                    <Send className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-sm font-bold text-white">Telegram</div>
                    <div className="text-xs font-mono text-gray-400">@Ulugb4k</div>
                  </div>
                </div>
                <span className="text-xs font-semibold text-[#FF5500]">Yozish →</span>
              </a>

              <a
                href={socialLinks.instagram}
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-between p-4 rounded-2xl bg-[#121212] border border-[#262626] hover:border-[#FF5500] group transition-all"
              >
                <div className="flex items-center gap-3.5">
                  <div className="w-11 h-11 rounded-xl bg-white/5 text-white flex items-center justify-center group-hover:bg-[#FF5500] transition-colors">
                    <Instagram className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-sm font-bold text-white">Instagram</div>
                    <div className="text-xs font-mono text-gray-400">@u.shuxratbekov</div>
                  </div>
                </div>
                <span className="text-xs font-semibold text-gray-400 group-hover:text-[#FF5500]">
                  Obuna →
                </span>
              </a>

              <a
                href={socialLinks.github}
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-between p-4 rounded-2xl bg-[#121212] border border-[#262626] hover:border-[#FF5500] group transition-all"
              >
                <div className="flex items-center gap-3.5">
                  <div className="w-11 h-11 rounded-xl bg-white/5 text-white flex items-center justify-center group-hover:bg-[#FF5500] transition-colors">
                    <Github className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-sm font-bold text-white">GitHub</div>
                    <div className="text-xs font-mono text-gray-400">github.com</div>
                  </div>
                </div>
                <span className="text-xs font-semibold text-gray-400 group-hover:text-[#FF5500]">
                  Kodlar →
                </span>
              </a>
            </div>

            <div className="flex items-center gap-2 text-sm text-gray-400 pt-1">
              <MapPin className="w-4 h-4 text-[#FF5500]" />
              <span>Andijon viloyati, Andijon shahri, 4-mikrorayon</span>
            </div>
          </div>

          {/* Right Form */}
          <div className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              className="rounded-3xl bg-[#121212] border border-[#262626] p-7 sm:p-9 space-y-5 shadow-2xl"
            >
              <div className="flex items-center gap-2.5 text-lg font-bold text-white mb-2">
                <MessageSquare className="w-5 h-5 text-[#FF5500]" />
                <span>Xabar qoldirish</span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label className="block text-xs font-mono uppercase tracking-wider text-gray-400 mb-2">
                    Ismingiz
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="Ismingizni kiriting"
                    className="input input-bordered w-full bg-[#191919] border-[#2C2C2C] focus:border-[#FF5500] focus:outline-none text-white rounded-xl"
                  />
                </div>

                <div>
                  <label className="block text-xs font-mono uppercase tracking-wider text-gray-400 mb-2">
                    Telegram yoki Telefon
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.contact}
                    onChange={(e) => setFormData({ ...formData, contact: e.target.value })}
                    placeholder="@username yoki +998..."
                    className="input input-bordered w-full bg-[#191919] border-[#2C2C2C] focus:border-[#FF5500] focus:outline-none text-white rounded-xl"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-mono uppercase tracking-wider text-gray-400 mb-2">
                  Xabar matni
                </label>
                <textarea
                  rows="4"
                  required
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  placeholder="Loyihangiz haqida qisqacha yozing..."
                  className="textarea textarea-bordered w-full bg-[#191919] border-[#2C2C2C] focus:border-[#FF5500] focus:outline-none text-white rounded-xl text-base"
                />
              </div>

              <button
                type="submit"
                className="btn w-full h-12 rounded-xl bg-[#FF5500] hover:bg-[#FF6E26] text-white border-none font-bold text-base shadow-lg shadow-[#FF5500]/25"
              >
                Xabarni Yuborish
              </button>

              {/* DaisyUI Toast Notification */}
              {submitted && (
                <div className="toast toast-end z-50">
                  <div className="alert bg-[#181818] border border-[#FF5500] text-white shadow-xl">
                    <CheckCircle2 className="w-5 h-5 text-[#FF5500]" />
                    <span>Xabaringiz qabul qilindi! Tez orada bog&apos;lanaman.</span>
                  </div>
                </div>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}

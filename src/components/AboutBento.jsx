import React from "react";
import { GraduationCap, Layers, MapPin, Rocket, Sparkles, UserCheck } from "lucide-react";

export default function AboutBento() {
  return (
    <section id="about" className="py-24 bg-[#0A0A0A] relative border-t border-[#1C1C1C]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="mb-14">
          <span className="font-mono text-xs uppercase tracking-[0.25em] text-[#FF5500] font-semibold">
            01 // Men haqimda
          </span>
          <h2 className="mt-2 text-3xl sm:text-5xl font-black text-white tracking-tight">
            Yosh, lekin katta tajribaga ega{" "}
            <span className="text-[#FF5500]">Full-Stack</span> dasturchi.
          </h2>
        </div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
          {/* Main Bio Card */}
          <div className="md:col-span-7 rounded-3xl bg-[#121212] border border-[#262626] hover:border-[#FF5500]/60 p-7 sm:p-9 transition-all duration-300 flex flex-col justify-between group">
            <div>
              <div className="w-12 h-12 rounded-2xl bg-[#FF5500]/15 text-[#FF5500] flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <UserCheck className="w-6 h-6" />
              </div>
              <h3 className="text-2xl font-bold text-white mb-4">
                Salom! Mening ismim Ulug&apos;bek.
              </h3>
              <p className="text-gray-400 leading-relaxed text-base sm:text-lg">
                Men 16 yoshdaman va O&apos;zbekistonning go&apos;zal{" "}
                <span className="text-white font-medium">
                  Andijon viloyati, Andijon shahri, 4-mikrorayon
                </span>{" "}
                hududida yashayman. Veb-dasturlashga bo&apos;lgan kuchli ishtiyoqim meni{" "}
                <span className="text-[#FF5500] font-semibold">META IT SCHOOL</span>ga olib keldi.
                Bu yerda 2 yildan ortiq vaqt davomida ham Frontend, ham Backend texnologiyalarini
                chuqur o&apos;rganib, amaliyotda 1000 dan ziyod turli murakkablikdagi loyihalarni
                qurdim.
              </p>
            </div>

            <div className="mt-8 pt-6 border-t border-[#222222] flex flex-wrap gap-3">
              <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-[#1B1B1B] text-xs font-medium text-gray-300 border border-[#2A2A2A]">
                <MapPin className="w-3.5 h-3.5 text-[#FF5500]" />
                Andijon sh., 4-mikrorayon
              </span>
              <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-[#1B1B1B] text-xs font-medium text-gray-300 border border-[#2A2A2A]">
                <Sparkles className="w-3.5 h-3.5 text-[#FF5500]" />
                16 yosh
              </span>
            </div>
          </div>

          {/* Right Column Stats + Academy */}
          <div className="md:col-span-5 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-1 gap-6">
            {/* Academy Card */}
            <div className="rounded-3xl bg-gradient-to-br from-[#161616] to-[#111111] border border-[#262626] hover:border-[#FF5500]/60 p-7 transition-all duration-300">
              <div className="flex items-center justify-between mb-4">
                <div className="w-11 h-11 rounded-2xl bg-white/5 text-white flex items-center justify-center border border-[#2E2E2E]">
                  <GraduationCap className="w-6 h-6 text-[#FF5500]" />
                </div>
                <span className="px-3 py-1 rounded-full bg-[#FF5500]/15 text-[#FF5500] font-mono text-xs font-bold">
                  2+ YIL TA&apos;LIM
                </span>
              </div>
              <h4 className="text-xl font-bold text-white">META IT SCHOOL</h4>
              <p className="text-sm text-gray-400 mt-2 leading-relaxed">
                Frontend &amp; Backend Full-Stack dasturlash kursi bitiruvchisi va amaliyotchi
                dasturchi.
              </p>
            </div>

            {/* Stats Row */}
            <div className="grid grid-cols-2 gap-6">
              <div className="rounded-3xl bg-[#121212] border border-[#262626] hover:border-[#FF5500] p-6 transition-all duration-300 group">
                <Rocket className="w-6 h-6 text-[#FF5500] mb-3 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                <div className="text-3xl sm:text-4xl font-black text-white">
                  1000<span className="text-[#FF5500]">+</span>
                </div>
                <p className="text-xs sm:text-sm text-gray-400 mt-1">
                  Qurilgan muvaffaqiyatli loyihalar
                </p>
              </div>

              <div className="rounded-3xl bg-[#121212] border border-[#262626] hover:border-[#FF5500] p-6 transition-all duration-300 group">
                <Layers className="w-6 h-6 text-[#FF5500] mb-3 group-hover:rotate-12 transition-transform" />
                <div className="text-3xl sm:text-4xl font-black text-white">
                  20<span className="text-[#FF5500]">+</span>
                </div>
                <p className="text-xs sm:text-sm text-gray-400 mt-1">
                  Zamonaviy texnologiya va kutubxonalar
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

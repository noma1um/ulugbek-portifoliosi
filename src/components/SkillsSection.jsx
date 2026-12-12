import React from "react";
import { Code, Cpu, BarChart3, Wrench } from "lucide-react";

const skillGroups = [
  {
    title: "Frontend & UI Dizayn",
    icon: Code,
    description: "Har qanday ekranga moslashuvchan, tezkor va zamonaviy interfeyslar.",
    skills: ["HTML5", "CSS3", "SASS / SCSS", "Tailwind CSS", "DaisyUI", "Bootstrap"],
  },
  {
    title: "JavaScript & Ekotizim",
    icon: Cpu,
    description: "Dinamik veb-ilovalar, SPA arxitektura va interaktiv slaydlar.",
    skills: [
      "JavaScript (ES6+)",
      "jQuery",
      "DOM Manipulation",
      "React",
      "React Router DOM",
      "React Bits",
      "Swiper.js",
      "Owl Carousel",
    ],
  },
  {
    title: "Grafika & Ma'lumotlar",
    icon: BarChart3,
    description: "Brauzerda 2D animatsiyalar, grafiklar va vizual kontent yaratish.",
    skills: ["HTML5 Canvas", "Canvas.js", "Morris.js", "Canva"],
  },
  {
    title: "Deploy, Backend & AI",
    icon: Wrench,
    description: "Server tomoni asoslari, bulutli hosting va sun'iy intellekt vositalari.",
    skills: ["Backend Basics", "GitHub", "Vercel", "Netlify", "AI Tools"],
  },
];

export default function SkillsSection() {
  return (
    <section id="skills" className="py-24 bg-[#0D0D0D] border-t border-[#1C1C1C]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-14 gap-4">
          <div>
            <span className="font-mono text-xs uppercase tracking-[0.25em] text-[#FF5500] font-semibold">
              02 // Texnologiyalar
            </span>
            <h2 className="mt-2 text-3xl sm:text-5xl font-black text-white tracking-tight">
              Mening <span className="text-[#FF5500]">Texnik</span> Arsenallim
            </h2>
          </div>
          <p className="text-gray-400 max-w-md text-sm sm:text-base">
            G&apos;oyadan tortib tayyor, internetga joylangan (deploy qilingan) mukammal mahsulotgacha
            bo&apos;lgan barcha vositalar.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {skillGroups.map((group) => {
            const IconComponent = group.icon;
            return (
              <div
                key={group.title}
                className="group rounded-3xl bg-[#121212] border border-[#262626] hover:border-[#FF5500] p-7 sm:p-8 transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl hover:shadow-[#FF5500]/10"
              >
                <div className="flex items-start justify-between gap-4 mb-5">
                  <div>
                    <h3 className="text-xl sm:text-2xl font-bold text-white group-hover:text-[#FF5500] transition-colors">
                      {group.title}
                    </h3>
                    <p className="text-sm text-gray-400 mt-1">{group.description}</p>
                  </div>
                  <div className="w-12 h-12 shrink-0 rounded-2xl bg-[#1B1B1B] border border-[#2C2C2C] group-hover:bg-[#FF5500] group-hover:border-[#FF5500] text-[#FF5500] group-hover:text-white flex items-center justify-center transition-all duration-300">
                    <IconComponent className="w-6 h-6" />
                  </div>
                </div>

                <div className="flex flex-wrap gap-2.5 pt-2">
                  {group.skills.map((skill) => (
                    <span
                      key={skill}
                      className="px-3.5 py-2 rounded-xl bg-[#1A1A1A] border border-[#2B2B2B] text-xs sm:text-sm font-mono font-medium text-gray-200 hover:border-[#FF5500] hover:text-white hover:bg-[#FF5500]/15 transition-all duration-200 cursor-default"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

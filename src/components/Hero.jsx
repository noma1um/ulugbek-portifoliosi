// import React from "react";
// import { ArrowRight, Code2, Sparkles, Send, Instagram, Github, MapPin } from "lucide-react";
// import HeroCanvas from "./HeroCanvas";
// import { socialLinks } from "../data/projects";

// export default function Hero() {
//   return (
//     <section
//       id="home"
//       className="relative min-h-screen flex items-center pt-24 pb-16 overflow-hidden bg-[#0A0A0A]"
//     >
//       {/* Interactive HTML5 Canvas Particle Network */}
//       <HeroCanvas />

//       {/* Subtle Orange Ambient Glow */}
//       <div className="absolute top-1/4 -left-32 w-96 h-96 bg-[#FF5500]/15 rounded-full blur-[130px] pointer-events-none" />
//       <div className="absolute bottom-10 right-0 w-96 h-96 bg-white/5 rounded-full blur-[130px] pointer-events-none" />

//       <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
//         <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
//           {/* Left Content */}
//           <div className="lg:col-span-7 space-y-6 animate-blur-reveal">
//             <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#161616] border border-[#2A2A2A] text-xs sm:text-sm font-medium text-gray-300">
//               <span className="h-2 w-2 rounded-full bg-[#FF5500] animate-ping" />
//               <span>Frontend &amp; Backend Web Dasturchi</span>
//               <span className="text-[#FF5500] font-mono">• 2+ Yil Tajriba</span>
//             </div>

//             <h1 className="text-4xl sm:text-6xl lg:text-7xl font-black tracking-tight leading-[1.08] text-white">
//               Salom, men{" "}
//               <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#FF5500] via-[#FF7A33] to-white">
//                 Ulug&apos;bek
//               </span>
//               <br />
//               <span className="text-gray-300 text-3xl sm:text-5xl lg:text-6xl font-extrabold">
//                 Raqamli Olam Quruvchisi.
//               </span>
//             </h1>

//             <p className="text-base sm:text-lg text-gray-400 max-w-2xl leading-relaxed">
//               Yoshim <strong className="text-white">16</strong> da.{" "}
//               <strong className="text-white">Andijon shahri, 4-mikrorayon</strong>danman.{" "}
//               <span className="text-[#FF5500] font-semibold">META IT SCHOOL</span>da 2+ yildan beri
//               Frontend va Backend yo&apos;nalishlarida tahsil olib,{" "}
//               <strong className="text-white">1000+ dan ortiq</strong> zamonaviy veb-loyihalarni
//               muvaffaqiyatli yaratdim.
//             </p>

//             {/* CTA Buttons */}
//             <div className="flex flex-wrap items-center gap-4 pt-2">
//               <a
//                 href="#projects"
//                 className="group inline-flex items-center gap-2.5 px-7 py-4 rounded-2xl bg-[#FF5500] hover:bg-[#FF6E26] text-white font-bold text-sm sm:text-base shadow-xl shadow-[#FF5500]/25 hover:shadow-[#FF5500]/45 transition-all duration-300 hover:-translate-y-0.5"
//               >
//                 <span>Loyihalarimni ko&apos;rish</span>
//                 <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
//               </a>

//               <a
//                 href={socialLinks.telegram}
//                 target="_blank"
//                 rel="noreferrer"
//                 className="inline-flex items-center gap-2.5 px-7 py-4 rounded-2xl bg-[#161616] hover:bg-[#222222] text-white border border-[#2A2A2A] hover:border-[#FF5500] font-semibold text-sm sm:text-base transition-all duration-300 hover:-translate-y-0.5"
//               >
//                 <Send className="w-4 h-4 text-[#FF5500]" />
//                 <span>Telegram orqali yozish</span>
//               </a>
//             </div>

//             {/* Social Bar */}
//             <div className="pt-4 flex flex-wrap items-center gap-6 text-sm text-gray-400">
//               <div className="flex items-center gap-3">
//                 <a
//                   href={socialLinks.telegram}
//                   target="_blank"
//                   rel="noreferrer"
//                   aria-label="Telegram"
//                   className="p-2.5 rounded-xl bg-[#141414] border border-[#2A2A2A] text-gray-300 hover:text-white hover:border-[#FF5500] hover:bg-[#FF5500]/10 transition-all"
//                 >
//                   <Send className="w-5 h-5" />
//                 </a>
//                 <a
//                   href={socialLinks.instagram}
//                   target="_blank"
//                   rel="noreferrer"
//                   aria-label="Instagram"
//                   className="p-2.5 rounded-xl bg-[#141414] border border-[#2A2A2A] text-gray-300 hover:text-white hover:border-[#FF5500] hover:bg-[#FF5500]/10 transition-all"
//                 >
//                   <Instagram className="w-5 h-5" />
//                 </a>
//                 <a
//                   href={socialLinks.github}
//                   target="_blank"
//                   rel="noreferrer"
//                   aria-label="GitHub"
//                   className="p-2.5 rounded-xl bg-[#141414] border border-[#2A2A2A] text-gray-300 hover:text-white hover:border-[#FF5500] hover:bg-[#FF5500]/10 transition-all"
//                 >
//                   <Github className="w-5 h-5" />
//                 </a>
//               </div>

//               <div className="h-5 w-[1px] bg-[#2A2A2A] hidden sm:block" />

//               <div className="flex items-center gap-1.5 text-gray-400">
//                 <MapPin className="w-4 h-4 text-[#FF5500]" />
//                 <span>Andijon, 4-mikrorayon</span>
//               </div>
//             </div>
//           </div>

//           {/* Right Animated Developer Terminal Card */}
//           <div className="lg:col-span-5 animate-float">
//             <div className="relative rounded-3xl bg-[#121212]/90 backdrop-blur-xl border border-[#2A2A2A] p-6 sm:p-7 shadow-2xl shadow-black/80 hover:border-[#FF5500]/60 transition-colors duration-500">
//               {/* Window Top Controls */}
//               <div className="flex items-center justify-between pb-4 mb-5 border-b border-[#242424]">
//                 <div className="flex items-center gap-2">
//                   <span className="w-3 h-3 rounded-full bg-[#FF5500]" />
//                   <span className="w-3 h-3 rounded-full bg-gray-500" />
//                   <span className="w-3 h-3 rounded-full bg-white/80" />
//                 </div>
//                 <span className="font-mono text-xs text-gray-400 flex items-center gap-1.5">
//                   <Code2 className="w-4 h-4 text-[#FF5500]" />
//                   ulugbek.config.js
//                 </span>
//               </div>

//               {/* Code Snippet */}
//               <pre className="font-mono text-xs sm:text-sm leading-relaxed overflow-x-auto text-gray-300">
//                 <code>
//                   <span className="text-[#FF5500]">const</span>{" "}
//                   <span className="text-white font-bold">developer</span> = {"{
// "}
//                   {"  "}ism: <span className="text-emerald-400">&quot;Ulug&apos;bek&quot;</span>,{"
// "}
//                   {"  "}yosh: <span className="text-[#FF5500]">16</span>,{"
// "}
//                   {"  "}manzil:{" "}
//                   <span className="text-emerald-400">
//                     &quot;Andijon, 4-mikrorayon&quot;
//                   </span>
//                   ,{"
// "}
//                   {"  "}akademiya:{" "}
//                   <span className="text-emerald-400">&quot;META IT SCHOOL&quot;</span>,{"
// "}
//                   {"  "}tajriba: <span className="text-emerald-400">&quot;2+ yil&quot;</span>,{"
// "}
//                   {"  "}loyihalarSoni: <span className="text-[#FF5500]">1000</span> +{" "}
//                   <span className="text-gray-500">&quot;+&quot;</span>,{"
// "}
//                   {"  "}stack: [{"
// "}
//                   {"    "}
//                   <span className="text-gray-200">&quot;React&quot;</span>,{" "}
//                   <span className="text-gray-200">&quot;Tailwind&quot;</span>,{" "}
//                   <span className="text-gray-200">&quot;DaisyUI&quot;</span>,{"
// "}
//                   {"    "}
//                   <span className="text-gray-200">&quot;JavaScript&quot;</span>,{" "}
//                   <span className="text-gray-200">&quot;Canvas&quot;</span>,{" "}
//                   <span className="text-gray-200">&quot;AI&quot;</span>
//                   {"
// "}
//                   {"  "}],{"
// "}
//                   {"  "}status:{" "}
//                   <span className="text-[#FF5500] font-semibold">
//                     &quot;Yangi loyihalarga tayyor!&quot;
//                   </span>
//                   {"
// "}
//                   {"};"}
//                 </code>
//               </pre>

//               {/* Bottom Mini Badge */}
//               <div className="mt-6 pt-4 border-t border-[#242424] flex items-center justify-between text-xs">
//                 <span className="flex items-center gap-1.5 text-gray-400">
//                   <Sparkles className="w-4 h-4 text-[#FF5500]" />
//                   Clean Code &amp; Modern UI
//                 </span>
//                 <span className="px-2.5 py-1 rounded-md bg-[#FF5500]/15 text-[#FF5500] font-mono font-semibold">
//                   v2026.1
//                 </span>
//               </div>
//             </div>
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// }









import React from "react";
import { ArrowRight, Code2, Sparkles, Send, Instagram, Github, MapPin } from "lucide-react";
import HeroCanvas from "./HeroCanvas";
import { socialLinks } from "../data/projects";

export default function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center pt-24 pb-16 overflow-hidden bg-[#0A0A0A]"
    >
      <HeroCanvas />

      <div className="absolute top-1/4 -left-32 w-96 h-96 bg-[#FF5500]/15 rounded-full blur-[130px] pointer-events-none" />
      <div className="absolute bottom-10 right-0 w-96 h-96 bg-white/5 rounded-full blur-[130px] pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7 space-y-6 animate-blur-reveal">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#161616] border border-[#2A2A2A] text-xs sm:text-sm font-medium text-gray-300">
              <span className="h-2 w-2 rounded-full bg-[#FF5500] animate-ping" />
              <span>Frontend &amp; Backend Web Dasturchi</span>
              <span className="text-[#FF5500] font-mono">• 2+ Yil Tajriba</span>
            </div>

            <h1 className="text-4xl sm:text-6xl lg:text-7xl font-black tracking-tight leading-[1.08] text-white">
              Salom, men{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#FF5500] via-[#FF7A33] to-white">
                Ulug&apos;bek
              </span>
              <br />
              <span className="text-gray-300 text-3xl sm:text-5xl lg:text-6xl font-extrabold">
                Raqamli Olam Quruvchisi.
              </span>
            </h1>

            <p className="text-base sm:text-lg text-gray-400 max-w-2xl leading-relaxed">
              Yoshim <strong className="text-white">16</strong> da.{" "}
              <strong className="text-white">Andijon shahri, 4-mikrorayon</strong>danman.{" "}
              <span className="text-[#FF5500] font-semibold">META IT SCHOOL</span>da 2+ yildan beri
              Frontend va Backend yo&apos;nalishlarida tahsil olib,{" "}
              <strong className="text-white">1000+ dan ortiq</strong> zamonaviy veb-loyihalarni
              muvaffaqiyatli yaratdim.
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <a
                href="#projects"
                className="group inline-flex items-center gap-2.5 px-7 py-4 rounded-2xl bg-[#FF5500] hover:bg-[#FF6E26] text-white font-bold text-sm sm:text-base shadow-xl shadow-[#FF5500]/25 hover:shadow-[#FF5500]/45 transition-all duration-300 hover:-translate-y-0.5"
              >
                <span>Loyihalarimni ko&apos;rish</span>
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </a>

              <a
                href={socialLinks.telegram}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2.5 px-7 py-4 rounded-2xl bg-[#161616] hover:bg-[#222222] text-white border border-[#2A2A2A] hover:border-[#FF5500] font-semibold text-sm sm:text-base transition-all duration-300 hover:-translate-y-0.5"
              >
                <Send className="w-4 h-4 text-[#FF5500]" />
                <span>Telegram orqali yozish</span>
              </a>
            </div>

            <div className="pt-4 flex flex-wrap items-center gap-6 text-sm text-gray-400">
              <div className="flex items-center gap-3">
                <a
                  href={socialLinks.telegram}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Telegram"
                  className="p-2.5 rounded-xl bg-[#141414] border border-[#2A2A2A] text-gray-300 hover:text-white hover:border-[#FF5500] hover:bg-[#FF5500]/10 transition-all"
                >
                  <Send className="w-5 h-5" />
                </a>
                <a
                  href={socialLinks.instagram}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Instagram"
                  className="p-2.5 rounded-xl bg-[#141414] border border-[#2A2A2A] text-gray-300 hover:text-white hover:border-[#FF5500] hover:bg-[#FF5500]/10 transition-all"
                >
                  <Instagram className="w-5 h-5" />
                </a>
                <a
                  href={socialLinks.github}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="GitHub"
                  className="p-2.5 rounded-xl bg-[#141414] border border-[#2A2A2A] text-gray-300 hover:text-white hover:border-[#FF5500] hover:bg-[#FF5500]/10 transition-all"
                >
                  <Github className="w-5 h-5" />
                </a>
              </div>

              <div className="h-5 w-[1px] bg-[#2A2A2A] hidden sm:block" />

              <div className="flex items-center gap-1.5 text-gray-400">
                <MapPin className="w-4 h-4 text-[#FF5500]" />
                <span>Andijon, 4-mikrorayon</span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 animate-float">
            <div className="relative rounded-3xl bg-[#121212]/90 backdrop-blur-xl border border-[#2A2A2A] p-6 sm:p-7 shadow-2xl shadow-black/80 hover:border-[#FF5500]/60 transition-colors duration-500">
              <div className="flex items-center justify-between pb-4 mb-5 border-b border-[#242424]">
                <div className="flex items-center gap-2">
                  <span className="w-3 h-3 rounded-full bg-[#FF5500]" />
                  <span className="w-3 h-3 rounded-full bg-gray-500" />
                  <span className="w-3 h-3 rounded-full bg-white/80" />
                </div>
                <span className="font-mono text-xs text-gray-400 flex items-center gap-1.5">
                  <Code2 className="w-4 h-4 text-[#FF5500]" />
                  ulugbek.config.js
                </span>
              </div>

              <pre className="font-mono text-xs sm:text-sm leading-relaxed overflow-x-auto text-gray-300">
                <code>
                  <span className="text-[#FF5500]">const</span>{" "}
                  <span className="text-white font-bold">developer</span> = {"{"}
                  {"\n"}
                  {"  "}ism: <span className="text-emerald-400">&quot;Ulug&apos;bek&quot;</span>,
                  {"\n"}
                  {"  "}yosh: <span className="text-[#FF5500]">16</span>,
                  {"\n"}
                  {"  "}manzil:{" "}
                  <span className="text-emerald-400">
                    &quot;Andijon, 4-mikrorayon&quot;
                  </span>
                  ,
                  {"\n"}
                  {"  "}akademiya:{" "}
                  <span className="text-emerald-400">&quot;META IT SCHOOL&quot;</span>,
                  {"\n"}
                  {"  "}tajriba: <span className="text-emerald-400">&quot;2+ yil&quot;</span>,
                  {"\n"}
                  {"  "}loyihalarSoni: <span className="text-[#FF5500]">1000</span> +{" "}
                  <span className="text-gray-500">&quot;+&quot;</span>,
                  {"\n"}
                  {"  "}stack: [
                  {"\n"}
                  {"    "}
                  <span className="text-gray-200">&quot;React&quot;</span>,{" "}
                  <span className="text-gray-200">&quot;Tailwind&quot;</span>,{" "}
                  <span className="text-gray-200">&quot;DaisyUI&quot;</span>,
                  {"\n"}
                  {"    "}
                  <span className="text-gray-200">&quot;JavaScript&quot;</span>,{" "}
                  <span className="text-gray-200">&quot;Canvas&quot;</span>,{" "}
                  <span className="text-gray-200">&quot;AI&quot;</span>
                  {"\n"}
                  {"  "}],
                  {"\n"}
                  {"  "}status:{" "}
                  <span className="text-[#FF5500] font-semibold">
                    &quot;Yangi loyihalarga tayyor!&quot;
                  </span>
                  {"\n"}
                  {"};"}
                </code>
              </pre>

              <div className="mt-6 pt-4 border-t border-[#242424] flex items-center justify-between text-xs">
                <span className="flex items-center gap-1.5 text-gray-400">
                  <Sparkles className="w-4 h-4 text-[#FF5500]" />
                  Clean Code &amp; Modern UI
                </span>
                <span className="px-2.5 py-1 rounded-md bg-[#FF5500]/15 text-[#FF5500] font-mono font-semibold">
                  v2026.1
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
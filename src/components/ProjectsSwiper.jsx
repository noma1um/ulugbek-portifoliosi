import React, { useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay } from "swiper/modules";
import { ExternalLink, Github, ChevronLeft, ChevronRight, FolderCode } from "lucide-react";
import { projectsData } from "../data/projects";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

export default function ProjectsSwiper() {
  const [selectedCategory, setSelectedCategory] = useState("Barchasi");

  const categories = [
    "Barchasi",
    ...Array.from(new Set(projectsData.map((item) => item.category))),
  ];

  const filteredProjects =
    selectedCategory === "Barchasi"
      ? projectsData
      : projectsData.filter((p) => p.category === selectedCategory);

  return (
    <section id="projects" className="py-24 bg-[#0A0A0A] border-t border-[#1C1C1C]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header & Filter Controls */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-12 gap-6">
          <div>
            <span className="font-mono text-xs uppercase tracking-[0.25em] text-[#FF5500] font-semibold">
              03 // Portfolio
            </span>
            <h2 className="mt-2 text-3xl sm:text-5xl font-black text-white tracking-tight">
              Tanlangan <span className="text-[#FF5500]">Eng Zo&apos;r</span> Loyihalarim
            </h2>
            <p className="text-gray-400 mt-2 text-sm sm:text-base">
              1000+ loyihalar orasidan saralangan ishlar (o&apos;zingizning loyihalaringizni{" "}
              <code className="text-[#FF5500] font-mono text-xs bg-[#181818] px-2 py-0.5 rounded">
                src/data/projects.js
              </code>{" "}
              faylidan qo&apos;shing).
            </p>
          </div>

          {/* Category Filter Pills + Custom Swiper Arrows */}
          <div className="flex flex-wrap items-center gap-3">
            <div className="flex flex-wrap gap-2">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all ${
                    selectedCategory === cat
                      ? "bg-[#FF5500] text-white shadow-lg shadow-[#FF5500]/25"
                      : "bg-[#141414] text-gray-400 border border-[#262626] hover:text-white hover:border-[#FF5500]"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            <div className="flex items-center gap-2 ml-auto">
              <button
                className="swiper-prev-btn p-3 rounded-xl bg-[#141414] border border-[#262626] text-white hover:bg-[#FF5500] hover:border-[#FF5500] transition-all"
                aria-label="Oldingi loyiha"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                className="swiper-next-btn p-3 rounded-xl bg-[#141414] border border-[#262626] text-white hover:bg-[#FF5500] hover:border-[#FF5500] transition-all"
                aria-label="Keyingi loyiha"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>

        {/* Swiper Carousel */}
        <Swiper
          modules={[Navigation, Pagination, Autoplay]}
          spaceBetween={24}
          slidesPerView={1}
          navigation={{
            prevEl: ".swiper-prev-btn",
            nextEl: ".swiper-next-btn",
          }}
          pagination={{ clickable: true }}
          autoplay={{ delay: 4500, disableOnInteraction: true }}
          breakpoints={{
            640: { slidesPerView: 1.4 },
            768: { slidesPerView: 2 },
            1024: { slidesPerView: 3 },
          }}
          className="pb-14"
        >
          {filteredProjects.map((project) => (
            <SwiperSlide key={project.id} className="h-auto">
              <article className="group h-full flex flex-col rounded-3xl bg-[#121212] border border-[#262626] hover:border-[#FF5500] overflow-hidden transition-all duration-300 hover:-translate-y-1.5">
                {/* Project Image */}
                <div className="relative h-52 overflow-hidden bg-[#1A1A1A]">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#121212] via-transparent to-transparent opacity-80" />
                  <span className="absolute top-4 left-4 px-3 py-1 rounded-full bg-[#0A0A0A]/85 backdrop-blur-md border border-[#2E2E2E] text-xs font-mono text-[#FF5500] font-semibold">
                    {project.category}
                  </span>
                </div>

                {/* Card Body */}
                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center gap-2 text-gray-500 text-xs font-mono mb-2">
                      <FolderCode className="w-4 h-4 text-[#FF5500]" />
                      <span>#{String(project.id).padStart(2, "0")}</span>
                    </div>
                    <h3 className="text-xl font-bold text-white group-hover:text-[#FF5500] transition-colors">
                      {project.title}
                    </h3>
                    <p className="text-sm text-gray-400 mt-2.5 leading-relaxed">
                      {project.description}
                    </p>
                  </div>

                  <div className="mt-6">
                    {/* Tech Badges */}
                    <div className="flex flex-wrap gap-1.5 mb-5">
                      {project.techStack.map((tech) => (
                        <span
                          key={tech}
                          className="px-2.5 py-1 rounded-lg bg-[#1A1A1A] text-gray-300 font-mono text-[11px] border border-[#282828]"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    {/* Links */}
                    <div className="pt-4 border-t border-[#222222] flex items-center justify-between gap-3">
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1.5 text-sm font-semibold text-white hover:text-[#FF5500] transition-colors"
                      >
                        <span>Jonli ko&apos;rish</span>
                        <ExternalLink className="w-4 h-4" />
                      </a>

                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1.5 text-sm font-medium text-gray-400 hover:text-white transition-colors"
                      >
                        <Github className="w-4 h-4" />
                        <span>Kod</span>
                      </a>
                    </div>
                  </div>
                </div>
              </article>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
}

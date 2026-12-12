import React, { useEffect, useState } from "react";
import { Menu, X, Terminal } from "lucide-react";

const navItems = [
  { label: "Bosh sahifa", href: "#home" },
  { label: "Men haqimda", href: "#about" },
  { label: "Ko'nikmalar", href: "#skills" },
  { label: "Loyihalar", href: "#projects" },
  { label: "Aloqa", href: "#contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 30);
      const totalHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      const currentProgress =
        totalHeight > 0 ? (window.scrollY / totalHeight) * 100 : 0;
      setScrollProgress(currentProgress);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-[#0A0A0A]/85 backdrop-blur-xl border-b border-[#2A2A2A] py-3 shadow-lg shadow-black/50"
          : "bg-transparent py-5"
      }`}
    >
      {/* Top Scroll Progress Bar */}
      <div
        className="absolute top-0 left-0 h-[2px] bg-gradient-to-r from-[#FF5500] to-[#FF8C42] transition-all duration-75"
        style={{ width: `${scrollProgress}%` }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        {/* Brand Logo */}
        <a
          href="#home"
          className="group flex items-center gap-2.5 text-xl sm:text-2xl font-black tracking-tight text-white"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#161616] border border-[#2A2A2A] text-[#FF5500] group-hover:border-[#FF5500] group-hover:bg-[#FF5500] group-hover:text-white transition-all duration-300">
            <Terminal className="w-5 h-5" />
          </span>
          <span>
            ULUG&apos;BEK<span className="text-[#FF5500]">.</span>
          </span>
        </a>

        {/* Desktop Links */}
        <nav className="hidden md:flex items-center gap-8">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-gray-300 hover:text-[#FF5500] transition-colors relative py-1 after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-0 after:h-[2px] after:bg-[#FF5500] hover:after:w-full after:transition-all after:duration-300"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* CTA Button */}
        <div className="hidden md:flex items-center gap-3">
          <a
            href="#contact"
            className="btn btn-sm h-10 px-5 rounded-xl bg-[#FF5500] hover:bg-[#FF6E26] text-white border-none font-semibold shadow-lg shadow-[#FF5500]/20 hover:shadow-[#FF5500]/40 transition-all duration-300"
          >
            Bog&apos;lanish
          </a>
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="md:hidden p-2 rounded-xl bg-[#161616] border border-[#2A2A2A] text-white hover:border-[#FF5500]"
          aria-label="Menyuni ochish"
        >
          {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Dropdown */}
      {mobileOpen && (
        <div className="md:hidden bg-[#121212] border-b border-[#2A2A2A] px-4 pt-3 pb-6 space-y-3">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => setMobileOpen(false)}
              className="block py-2.5 px-3 rounded-lg text-gray-200 hover:bg-[#1E1E1E] hover:text-[#FF5500] font-medium transition-colors"
            >
              {item.label}
            </a>
          ))}
          <a
            href="#contact"
            onClick={() => setMobileOpen(false)}
            className="btn w-full bg-[#FF5500] hover:bg-[#FF6E26] text-white border-none rounded-xl mt-2"
          >
            Bog&apos;lanish
          </a>
        </div>
      )}
    </header>
  );
}

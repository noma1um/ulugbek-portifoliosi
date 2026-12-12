import React, { useEffect, useState } from "react";

export default function Preloader({ onFinish }) {
  const [progress, setProgress] = useState(0);
  const [fadeOut, setFadeOut] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(() => {
            setFadeOut(true);
            setTimeout(() => onFinish(), 500);
          }, 200);
          return 100;
        }
        return prev + Math.floor(Math.random() * 14) + 6;
      });
    }, 65);

    return () => clearInterval(interval);
  }, [onFinish]);

  return (
    <div
      className={`fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#0A0A0A] transition-opacity duration-500 ${
        fadeOut ? "opacity-0 pointer-events-none" : "opacity-100"
      }`}
    >
      <div className="relative flex flex-col items-center">
        <div className="mb-4 flex items-center gap-2 text-3xl sm:text-5xl font-black tracking-tighter">
          <span className="text-white">ULUG&apos;BEK</span>
          <span className="inline-block h-3 w-3 rounded-full bg-[#FF5500] animate-ping" />
        </div>
        <p className="font-mono text-xs uppercase tracking-[0.3em] text-gray-400 mb-6">
          Portfolio Yuklanmoqda...
        </p>

        <div className="w-64 sm:w-80 h-1.5 bg-[#1F1F1F] rounded-full overflow-hidden border border-[#2A2A2A]">
          <div
            className="h-full bg-gradient-to-r from-[#FF5500] to-[#FF8533] transition-all duration-150 ease-out"
            style={{ width: `${Math.min(progress, 100)}%` }}
          />
        </div>
        <span className="mt-3 font-mono text-xs text-[#FF5500] font-semibold">
          {Math.min(progress, 100)}%
        </span>
      </div>
    </div>
  );
}

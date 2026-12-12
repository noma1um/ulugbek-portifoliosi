import React from "react";

export default function Footer() {
  return (
    <footer className="bg-[#080808] border-t border-[#1D1D1D] py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-gray-400">
        <div className="font-black text-white tracking-tight text-lg">
          ULUG&apos;BEK<span className="text-[#FF5500]">.</span>
        </div>

        <p className="text-center">
          © 2026 Ulug&apos;bek. Barcha huquqlar himoyalangan.
        </p>

        <p className="font-mono text-xs text-gray-500">
          Andijon • META IT SCHOOL
        </p>
      </div>
    </footer>
  );
}

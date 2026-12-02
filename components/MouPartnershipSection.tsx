"use client";

import React from "react";
import Image from "next/image";
import { ArrowRight, Handshake } from "lucide-react";

interface MouPartnershipSectionProps {
  onLearnMore?: () => void;
}

export default function MouPartnershipSection({
  onLearnMore,
}: MouPartnershipSectionProps) {
  const handleLearnMore = () => {
    if (onLearnMore) {
      onLearnMore();
    } else {
      const el = document.getElementById("about");
      if (el) {
        el.scrollIntoView({ behavior: "smooth" });
      }
    }
  };

  return (
    <section
      id="academic-partnership"
      className="relative py-12 sm:py-16 bg-[#050505] text-[#F2F4F7] border-t border-white/10 overflow-hidden"
    >
      {/* Subtle ambient glows */}
      <div className="absolute -top-24 right-1/4 w-[360px] h-[360px] bg-[#1D4ED8]/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute -bottom-24 left-1/4 w-[360px] h-[360px] bg-[#FF8A00]/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="rounded-2xl sm:rounded-3xl bg-[#0D1B2A]/45 border border-white/10 p-6 sm:p-10 lg:p-12 shadow-2xl backdrop-blur-sm">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            {/* Left Column: Co-branded Lockup */}
            <div className="lg:col-span-5 flex flex-col items-center lg:items-start justify-center space-y-5">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-black tracking-widest uppercase bg-[#FF8A00]/10 border border-[#FF8A00]/30 text-[#FF8A00]">
                <Handshake className="w-3.5 h-3.5" />
                <span>ACADEMIC MOU PARTNERSHIP</span>
              </div>

              <div className="relative w-full p-6 sm:p-8 rounded-2xl bg-gradient-to-br from-[#050505] via-[#0A1320] to-[#050505] border border-[#FF8A00]/35 shadow-[0_0_40px_rgba(255,138,0,0.12)] flex flex-col items-center justify-center gap-3 overflow-hidden">
                {/* Highlight glow behind university logo */}
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,138,0,0.14)_0%,transparent_70%)] pointer-events-none" />

                {/* Highlighted & Enlarged COWRIN Logo */}
                <div className="relative z-10 w-full max-w-[340px] h-24 sm:h-28 flex items-center justify-center overflow-hidden rounded-xl bg-white/[0.03] border border-white/10 px-6 py-4">
                  <Image
                    src="/images/cowrin-logo.webp"
                    alt="COWRIN"
                    width={260}
                    height={72}
                    style={{ width: "auto", height: "auto" }}
                    className="max-h-14 sm:max-h-16 w-auto object-contain brightness-110 drop-shadow-[0_0_18px_rgba(255,138,0,0.25)]"
                  />
                </div>

                <span className="relative z-10 text-2xl font-black text-[#FF8A00] select-none leading-none">
                  ×
                </span>

                {/* Highlighted & Enlarged Presidency University Logo */}
                <div className="relative z-10 w-full max-w-[340px] h-28 sm:h-32 flex items-center justify-center overflow-hidden rounded-xl bg-white/[0.03] border border-white/10 px-4">
                  <Image
                    src="/images/presidency-university-logo.png"
                    alt="Presidency University"
                    width={360}
                    height={360}
                    className="w-full h-auto scale-110 object-contain drop-shadow-[0_0_18px_rgba(255,255,255,0.2)]"
                  />
                </div>
              </div>
            </div>

            {/* Right Column: Title, Description & CTA */}
            <div className="lg:col-span-7 space-y-5 text-center lg:text-left">
              <p className="text-sm sm:text-base font-bold tracking-wide text-[#FF8A00]">
                COWRIN × Presidency University
              </p>

              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-white tracking-tight leading-tight">
                Strengthening Connections Between Academia and Industry
              </h2>

              <p className="text-base sm:text-lg text-slate-300 leading-relaxed font-normal">
                COWRIN has signed a Memorandum of Understanding (MoU) with
                Presidency University, reflecting our commitment to fostering
                meaningful academic collaboration and industry-focused learning.
              </p>

              <div className="pt-1 flex justify-center lg:justify-start">
                <button
                  onClick={handleLearnMore}
                  className="px-6 py-3.5 rounded-xl font-bold text-sm tracking-wide text-white transition-all duration-300 inline-flex items-center gap-2.5 group cursor-pointer shadow-lg hover:scale-105 active:scale-95"
                  style={{
                    background: "linear-gradient(135deg, #FF8A00, #E07A00)",
                    border: "1px solid #FF8A00",
                    boxShadow: "0 10px 25px rgba(255, 138, 0, 0.3)",
                  }}
                >
                  <span>Learn More About COWRIN</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

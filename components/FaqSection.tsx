"use client";

import { useState } from "react";
import { ChevronDown, HelpCircle } from "lucide-react";
import { HIGHLAND_FAQS } from "@/lib/faqs";

export default function FaqSection() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const faqs = HIGHLAND_FAQS;

  const toggleFaq = (index: number) => {
    setOpenFaq(openFaq === index ? null : index);
  };

  return (
    <section id="faq" className="py-10 sm:py-16 lg:py-20 bg-white">
      <div className="max-w-4xl mx-auto px-3.5 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="scroll-reveal text-center max-w-2xl mx-auto mb-8 sm:mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#C58E47]/15 border border-[#C58E47]/30 mb-2.5 text-[#243D2C]">
            <HelpCircle className="w-3.5 h-3.5 text-[#C58E47]" />
            <span className="text-xs font-bold uppercase tracking-wider">
              Highland Travel Guidance
            </span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-[#243D2C] tracking-tight mb-3">
            Frequently Asked Questions
          </h2>
          <p className="text-sm sm:text-base text-[#3E5244] leading-relaxed font-normal">
            Helpful answers to make your arrival, mountain excursions, and stay completely smooth.
          </p>
        </div>

        {/* FAQ Accordion */}
        <div className="space-y-3.5">
          {faqs.map((faq, index) => {
            const isOpen = openFaq === index;
            return (
              <div
                key={index}
                className={`rounded-2xl border overflow-hidden transition-all duration-200 ${
                  isOpen
                    ? "bg-white border-[#C58E47]/60 shadow-[0_12px_28px_-14px_rgba(36,61,44,0.14)]"
                    : "bg-[#FAF8F4] border-[#E6DFD3] hover:border-[#DFB775]"
                }`}
              >
                <button
                  type="button"
                  onClick={() => toggleFaq(index)}
                  className="w-full p-5 sm:p-6 text-left flex items-center justify-between gap-4 focus:outline-hidden focus-visible:ring-2 focus-visible:ring-[#243D2C]"
                  aria-expanded={isOpen}
                >
                  <span className="text-sm sm:text-base font-bold text-[#1F2923] hover:text-[#C58E47] transition-colors">
                    {faq.question}
                  </span>
                  <div
                    className={`w-7 h-7 rounded-full bg-white border border-[#E2E6E3] flex items-center justify-center flex-shrink-0 text-[#243D2C] transition-transform duration-300 ${isOpen ? "rotate-180 bg-[#243D2C] text-white" : ""
                      }`}
                  >
                    <ChevronDown className="w-4 h-4" />
                  </div>
                </button>

                {isOpen && (
                  <div className="px-5 sm:px-6 pb-6 pt-2 text-sm sm:text-[15px] text-[#243529] font-normal leading-[1.75] border-t border-[#EAE5DC] animate-in fade-in duration-200">
                    {faq.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>


      </div>
    </section>
  );
}

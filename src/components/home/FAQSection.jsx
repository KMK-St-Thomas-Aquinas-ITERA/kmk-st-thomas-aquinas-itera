"use client";

import React, { useState } from "react";

const FAQItem = ({ question, answer, isOpen, onToggle }) => {
  return (
    <div className="bg-white rounded-xl shadow-sm hover:shadow-md transition-all duration-300 overflow-hidden border border-gray-100">
      <button
        onClick={onToggle}
        className="w-full p-4 sm:p-5 flex items-center justify-between text-left cursor-pointer focus:outline-none focus:ring-2 focus:ring-[#FFDF9E] focus:ring-inset"
        aria-expanded={isOpen}
      >
        <h3 className="text-sm sm:text-base md:text-lg font-bold text-[#261A00] flex items-center pr-4">
          <span className="flex-shrink-0 w-6 h-6 sm:w-7 sm:h-7 bg-gradient-to-br from-[#FFDF9E] to-[#d9ba6d] rounded-full flex items-center justify-center mr-3 text-[#795900] text-xs sm:text-sm font-bold shadow-sm">
            Q
          </span>
          {question}
        </h3>
        <span
          className={`flex-shrink-0 w-6 h-6 sm:w-7 sm:h-7 rounded-full flex items-center justify-center transition-all duration-300 ${
            isOpen ? "bg-[#FC696D] rotate-180" : "bg-[#FCEDC6]"
          }`}
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className={`h-4 w-4 transition-colors duration-300 ${
              isOpen ? "text-white" : "text-[#795900]"
            }`}
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M19 9l-7 7-7-7"
            />
          </svg>
        </span>
      </button>
      <div
        className={`overflow-hidden transition-all duration-300 ease-in-out ${
          isOpen ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <div className="px-4 sm:px-5 pb-4 sm:pb-5 pt-0">
          <div className="pl-9 sm:pl-10 border-l-2 border-[#FFDF9E] ml-3">
            <p className="text-sm sm:text-base text-gray-700 leading-relaxed">
              {answer}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

const FAQSection = ({
  title = "Pertanyaan yang Sering Diajukan",
  description = "Temukan jawaban atas pertanyaan umum seputar KMK St. Thomas Aquinas ITERA",
  faqs = [
    {
      question: "Bagaimana cara bergabung dengan KMK St. Thomas Aquinas ITERA?",
      answer:
        "Kamu dapat bergabung dengan menghubungi pengurus KMK melalui kontak yang tersedia atau datang langsung pada kegiatan rutin kami.",
    },
    {
      question: "Apa saja kegiatan rutin KMK St. Thomas Aquinas?",
      answer:
        "Kegiatan rutin kami meliputi pertemuan mingguan, pendalaman iman, perayaan Ekaristi, kegiatan sosial, dan berbagai kegiatan pengembangan diri.",
    },
    {
      question: "Dimana lokasi sekretariat KMK St. Thomas Aquinas?",
      answer:
        "Saat ini KMK St. Thomas Aquinas belum memiliki lokasi sekretariat yang tetap. Untuk informasi lebih lanjut tentang lokasi pertemuan, silakan hubungi pengurus KMK.",
    },
    {
      question: "Apakah ada biaya keanggotaan untuk bergabung?",
      answer:
        "Tidak ada biaya keanggotaan wajib. Namun, kami memiliki iuran sukarela untuk mendukung berbagai kegiatan.",
    },
  ],
}) => {
  const [openIndex, setOpenIndex] = useState(null);

  const handleToggle = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="py-12 sm:py-16 md:py-20 bg-[#FFF8EB]">
      <div className="container mx-auto px-4 sm:px-6 md:px-10">
        <div className="text-center mb-8 sm:mb-12">
          <h2 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold text-[#261A00] mb-4 sm:mb-6">
            {title}
          </h2>
          <div className="h-1 w-16 sm:w-24 bg-[#FC696D] mx-auto mb-4 sm:mb-8"></div>
          <p className="text-sm sm:text-base md:text-lg text-gray-700 max-w-2xl mx-auto px-2">
            {description}
          </p>
        </div>

        <div className="flex flex-col gap-3 sm:gap-4 max-w-3xl mx-auto">
          {faqs.map((faq, index) => (
            <FAQItem
              key={index}
              question={faq.question}
              answer={faq.answer}
              isOpen={openIndex === index}
              onToggle={() => handleToggle(index)}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default FAQSection;

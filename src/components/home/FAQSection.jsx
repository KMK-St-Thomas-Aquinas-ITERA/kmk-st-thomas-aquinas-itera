"use client";

import React from 'react';
import Link from "next/link";

const FAQItem = ({ question, answer }) => {
  return (
    <div className="bg-white p-4 sm:p-6 rounded-xl shadow-md hover:scale-[1.02] transition-transform duration-300">
      <h3 className="text-sm sm:text-base md:text-lg font-bold text-[#261A00] mb-2 sm:mb-3 flex items-start">
        <span className="flex-shrink-0 w-5 h-5 sm:w-6 sm:h-6 bg-[#FFDF9E] rounded-full flex items-center justify-center mr-2 sm:mr-3 text-[#795900] text-xs sm:text-sm">
          Q
        </span>
        {question}
      </h3>
      <p className="text-xs sm:text-sm md:text-base text-gray-700 pl-7 sm:pl-9">
        {answer}
      </p>
    </div>
  );
};

const FAQSection = ({
  title = "Pertanyaan yang Sering Diajukan",
  description = "Temukan jawaban atas pertanyaan umum seputar KMK St. Thomas Aquinas ITERA.",
  viewAllText = "Lihat Semua FAQ",
  viewAllLink = "/faq",
  faqs = [
    {
      question: "Bagaimana cara bergabung dengan KMK St. Thomas Aquinas ITERA?",
      answer: "Anda dapat bergabung dengan menghubungi pengurus KMK melalui kontak yang tersedia atau datang langsung pada kegiatan rutin kami."
    },
    {
      question: "Apa saja kegiatan rutin KMK St. Thomas Aquinas?",
      answer: "Kegiatan rutin kami meliputi pertemuan mingguan, pendalaman iman, perayaan Ekaristi, kegiatan sosial, dan berbagai kegiatan pengembangan diri."
    },
    {
      question: "Dimana lokasi sekretariat KMK St. Thomas Aquinas?",
      answer: "Sekretariat KMK St. Thomas Aquinas berlokasi di area kampus ITERA, tepatnya di Gedung Student Center lantai 2."
    },
    {
      question: "Apakah ada biaya keanggotaan untuk bergabung?",
      answer: "Tidak ada biaya keanggotaan wajib. Namun, kami memiliki iuran sukarela untuk mendukung berbagai kegiatan komunitas."
    }
  ]
}) => {
  return (
    <section className="py-10 sm:py-16 bg-yellow-50">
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

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6 max-w-4xl mx-auto">
          {faqs.map((faq, index) => (
            <FAQItem key={index} question={faq.question} answer={faq.answer} />
          ))}
        </div>

        <div className="mt-6 sm:mt-8 text-center">
          <Link
            href={viewAllLink}
            className="inline-flex items-center px-4 py-2 sm:px-6 sm:py-3 bg-[#FCEDC6] text-[#795900] rounded-lg text-xs sm:text-sm font-medium transition-colors hover:bg-[#d9ba6d]"
          >
            {viewAllText}
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-3 w-3 sm:h-4 sm:w-4 ml-1 sm:ml-2"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M17 8l4 4m0 0l-4 4m4-4H3"
              />
            </svg>
          </Link>
        </div>
      </div>
    </section>
  );
};

export default FAQSection;
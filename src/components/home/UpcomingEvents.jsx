"use client";

import React from 'react';
import Link from "next/link";
import Image from "next/image";

const EventCard = ({ event }) => {
  return (
    <div className="bg-white rounded-xl shadow-md overflow-hidden hover:-translate-y-1 transition-transform duration-300">
      <div className="relative h-40 sm:h-48 bg-gray-200">
        {event.image ? (
          <Image
            src={event.image}
            alt={event.title}
            fill
            className="object-cover"
          />
        ) : null}
        <div className="absolute top-3 sm:top-4 left-3 sm:left-4 bg-[#FC696D] text-white text-xs font-medium px-2.5 py-0.5 sm:px-3 sm:py-1 rounded-full">
          {event.date}
        </div>
      </div>
      <div className="p-4 sm:p-6">
        <h3 className="text-base sm:text-lg md:text-xl font-bold text-gray-900 mb-1.5 sm:mb-2">
          {event.title}
        </h3>
        <p className="text-xs sm:text-sm text-gray-600 mb-3 sm:mb-4 line-clamp-2">
          {event.description}
        </p>
        <div className="flex items-center text-xs sm:text-sm text-gray-500 mb-3 sm:mb-4">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-4 w-4 sm:h-5 sm:w-5 mr-1 text-[#795900]"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
            />
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
            />
          </svg>
          <span className="text-xs">{event.location}</span>
        </div>
        <Link
          href={event.detailLink}
          className="inline-flex items-center px-3 py-1.5 sm:px-4 sm:py-2 bg-[#795900] text-[#FFDF9E] rounded-lg text-xs sm:text-sm font-medium transition-colors hover:bg-[#57503e]"
        >
          Detail Acara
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
              d="M14 5l7 7m0 0l-7 7m7-7H3"
            />
          </svg>
        </Link>
      </div>
    </div>
  );
};

const UpcomingEvents = ({
  title = "Acara Mendatang",
  description = "Jangan lewatkan kegiatan-kegiatan menarik dari KMK St. Thomas Aquinas ITERA.",
  viewAllText = "Semua Acara",
  viewAllLink = "/event",
  events = [
    {
      id: 1,
      title: "Perayaan Paskah 2025",
      date: "30 Mar 2025",
      description: "Perayaan Paskah bersama seluruh anggota KMK St. Thomas Aquinas ITERA.",
      location: "Aula Gereja Santo Yoseph Bandar Lampung",
      detailLink: "/event/detail-event",
      image: "/image2.webp"
    },
    {
      id: 2,
      title: "Retret Mahasiswa Katolik",
      date: "15 Apr 2025",
      description: "Retret untuk memperdalam iman dan spiritualitas mahasiswa katolik ITERA.",
      location: "Wisma Katolik Tanjung Karang",
      detailLink: "/event/detail-event",
      image: "/galery-2.webp"
    },
    {
      id: 3,
      title: "Bakti Sosial Panti Asuhan",
      date: "22 Apr 2025",
      description: "Kunjungan dan bakti sosial ke Panti Asuhan Santo Vincentius.",
      location: "Panti Asuhan Santo Vincentius",
      detailLink: "/event/detail-event",
      image: "/galery-3.webp"
    }
  ]
}) => {
  return (
    <section className="py-10 sm:py-16 bg-yellow-50">
      <div className="container mx-auto px-4 sm:px-6 md:px-10">
        <div className="flex flex-col md:flex-row items-center justify-between mb-8 sm:mb-12">
          <div>
            <h2 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold text-[#261A00] mb-3 sm:mb-4 text-center md:text-left">
              {title}
            </h2>
            <div className="h-1 w-16 sm:w-24 bg-[#FC696D] mb-3 sm:mb-4 mx-auto md:mx-0"></div>
            <p className="text-sm sm:text-base md:text-lg text-gray-700 max-w-xl text-center md:text-left">
              {description}
            </p>
          </div>
          <Link
            href={viewAllLink}
            className="mt-4 md:mt-0 inline-flex items-center px-4 py-2 sm:px-6 sm:py-3 bg-[#261A00] text-white rounded-lg text-xs sm:text-sm font-medium transition-colors hover:bg-[#3d2a00]"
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

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 sm:gap-6">
          {events.map((event) => (
            <EventCard key={event.id} event={event} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default UpcomingEvents;
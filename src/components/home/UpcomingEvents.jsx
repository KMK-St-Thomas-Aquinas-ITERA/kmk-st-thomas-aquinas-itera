"use client";

import React, { useState, useEffect, useCallback } from "react";
import Image from "next/image";
import { db } from "@/config/firebase";
import { collection, getDocs, query, orderBy, limit } from "firebase/firestore";
import { CalendarX } from 'lucide-react';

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
      </div>
    </div>
  );
};

const SkeletonLoader = () => (
  <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-2 sm:gap-3 md:gap-4">
    {[...Array(8)].map((_, i) => (
      <div
        key={i}
        className="relative aspect-square bg-gray-200 rounded-lg animate-pulse"
      ></div>
    ))}
  </div>
);

export default function UpcomingEvents({
  title = "Acara Mendatang",
  description = "Jangan lewatkan kegiatan-kegiatan menarik dari KMK St. Thomas Aquinas ITERA.",
}) {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchUpcomingEvents = useCallback(async () => {
    setLoading(true);
    try {
      const q = query(
        collection(db, "upcomingEvents"),
        orderBy("createdAt", "desc"),
        limit(3)
      );
      const snapshot = await getDocs(q);
      setEvents(snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() })));
    } catch (error) {
      console.error("Error fetching upcoming events:", error);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchUpcomingEvents();
  }, [fetchUpcomingEvents]);

  return (
    <section className="py-10 sm:py-16 bg-yellow-50">
      <div className="container mx-auto px-4 sm:px-6 md:px-10">
        <div className="flex flex-col items-center justify-center mb-8 sm:mb-12">
          <div className="text-center">
            <h2 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold text-[#261A00] mb-3 sm:mb-4">
              {title}
            </h2>
            <div className="h-1 w-16 sm:w-24 bg-[#FC696D] mb-3 sm:mb-4 mx-auto"></div>
            <p className="text-sm sm:text-base md:text-lg text-gray-700 max-w-xl">
              Jangan lewatkan kegiatan-kegiatan menarik dari KMK St. Thomas Aquinas ITERA.
            </p>
          </div>
        </div>

        {loading ? (
          <SkeletonLoader />
        ) : events.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 sm:gap-6">
            {events.map((event) => (
              <EventCard
                key={event.id}
                event={{
                  ...event,
                  detailLink: event.detailLink || `/event/${event.id}`,
                  image: event.imageUrl,
                }}
              />
            ))}
          </div>
        ) : (
          <div className="text-center py-16 bg-white rounded-xl shadow-sm border border-gray-100">
            <div className="flex justify-center mb-4">
              <CalendarX className="w-12 h-12 text-gray-300" />
            </div>
            <p className="text-gray-600 font-medium">
              Tidak ada acara yang dijadwalkan dalam waktu dekat.
            </p>
            <p className="text-sm text-gray-400 mt-1">
              Silakan periksa kembali nanti.
            </p>
          </div>
        )}
      </div>
    </section>
  );
}

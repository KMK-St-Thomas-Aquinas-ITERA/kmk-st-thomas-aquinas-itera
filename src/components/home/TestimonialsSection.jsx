"use client";

import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";
import TestimonialCard from "./TestimonialCard";
import { useTestimonials } from "@/hooks/useTestimonials";

export default function TestimonialSection() {
  const { testimonials, loading } = useTestimonials();

  if (loading) {
    return (
      <section className="py-12 sm:py-16 md:py-20 bg-yellow-50">
        <div className="container mx-auto px-4">
          <div className="h-96 flex items-center justify-center text-gray-500">
            Memuat testimoni...
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="py-12 sm:py-16 md:py-20 bg-yellow-50">
      <div className="container mx-auto px-4 sm:px-6 md:px-10">
        <div className="text-center mb-8 sm:mb-12">
          <h2 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold text-[#261A00] mb-4 sm:mb-6">
            Apa Kata Mereka?
          </h2>
          <div className="h-1 w-16 sm:w-24 bg-[#795900] mx-auto mb-4 sm:mb-8"></div>
          <p className="text-sm sm:text-base md:text-lg text-gray-700 max-w-2xl mx-auto px-2">
            Dengarkan pengalaman mereka yang telah bergabung dengan komunitas
            KMK St. Thomas Aquinas ITERA.
          </p>
        </div>

        <div className="mt-8 sm:mt-12">
          <Swiper
            spaceBetween={20}
            centeredSlides={false}
            autoplay={{
              delay: 2000,
              disableOnInteraction: false,
            }}
            pagination={{
              clickable: true,
            }}
            breakpoints={{
              320: {
                slidesPerView: 1,
                spaceBetween: 15,
              },
              640: {
                slidesPerView: 1,
                spaceBetween: 20,
              },
              768: {
                slidesPerView: 2,
                spaceBetween: 25,
              },
              1024: {
                slidesPerView: 3,
                spaceBetween: 30,
              },
            }}
            modules={[Autoplay, Pagination]}
            className="testimonialSwiper px-1 sm:px-0"
          >
            {testimonials.map((testimonial) => (
              <SwiperSlide key={testimonial.id}>
                <TestimonialCard
                  testimonial={{ ...testimonial, image: testimonial.imageUrl }}
                />
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </div>
    </section>
  );
}

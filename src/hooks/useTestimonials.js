import { testimonialData } from "@/lib/testimonialData";

export const useTestimonials = () => {
  return { testimonials: testimonialData, loading: false, error: null };
};

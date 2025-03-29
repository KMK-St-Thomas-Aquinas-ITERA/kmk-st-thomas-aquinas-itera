import Image from "next/image";

export default function TestimonialCard({ testimonial }) {
  const { name, department, batch, image, content, rating } = testimonial;
  
  return (
    <div className="bg-white p-4 sm:p-6 rounded-xl shadow-md hover:-translate-y-1 transition-transform duration-300 h-full flex flex-col">
      <div className="flex items-center mb-3 sm:mb-4">
        {image ? (
          <Image
            src={image}
            alt={name}
            width={48}
            height={48}
            className="w-10 h-10 sm:w-12 sm:h-12 rounded-full object-cover mr-3 sm:mr-4"
          />
        ) : (
          <div className="w-10 h-10 sm:w-12 sm:h-12 bg-gray-200 rounded-full mr-3 sm:mr-4 flex items-center justify-center text-gray-500">
            {name.charAt(0)}
          </div>
        )}
        <div>
          <h4 className="text-sm sm:text-base font-bold text-gray-900">
            {name}
          </h4>
          <p className="text-xs sm:text-sm text-gray-600">
            {department} {batch && `/ ${batch}`}
          </p>
        </div>
      </div>
      <p className="text-xs sm:text-sm md:text-base text-gray-700 italic flex-grow">
        "{content}"
      </p>
      <div className="mt-3 sm:mt-4 flex text-yellow-500">
        {[...Array(5)].map((_, i) => (
          <svg
            key={i}
            xmlns="http://www.w3.org/2000/svg"
            className={`h-4 w-4 sm:h-5 sm:w-5 ${i < rating ? 'text-yellow-500' : 'text-gray-300'}`}
            viewBox="0 0 20 20"
            fill="currentColor"
          >
            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
          </svg>
        ))}
      </div>
    </div>
  );
}
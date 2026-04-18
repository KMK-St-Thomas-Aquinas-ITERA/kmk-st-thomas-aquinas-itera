import Image from "next/image";

export default function TestimonialCard({ testimonial }) {
  const { name, department, batch, image, content, rating } = testimonial;

  return (
    <div className="bg-white p-5 sm:p-7 rounded-2xl shadow-md hover:-translate-y-1 hover:shadow-lg transition-all duration-300 h-full flex flex-col relative overflow-hidden border border-gray-100">
      {/* Decorative quote mark */}
      {/* <div className="absolute -top-2 -left-1 text-[80px] sm:text-[100px] font-serif text-[#FCEDC6] leading-none select-none pointer-events-none z-0">
        "
      </div> */}

      {/* Content wrapper with z-index */}
      <div className="relative z-10 flex items-center mb-4 sm:mb-5">
          {image ? (
            <div className="relative">
              <Image
                src={image}
                alt={name}
                width={56}
                height={56}
                className="w-12 h-12 sm:w-14 sm:h-14 rounded-full object-cover mr-3 sm:mr-4 ring-2 ring-[#FCEDC6] ring-offset-2"
              />
            </div>
          ) : (
            <div className="w-12 h-12 sm:w-14 sm:h-14 bg-gradient-to-br from-[#FCEDC6] to-[#d9ba6d] rounded-full mr-3 sm:mr-4 flex items-center justify-center text-[#795900] font-bold text-lg sm:text-xl ring-2 ring-[#FCEDC6] ring-offset-2">
              {name.charAt(0)}
            </div>
          )}
          <div>
            <h4 className="text-sm sm:text-base font-bold text-[#261A00]">
              {name}
            </h4>
            <p className="text-xs sm:text-sm text-gray-600">
              {department} {batch && `/ ${batch}`}
            </p>
          </div>
        </div>

        <p className="relative-z text-sm sm:text-base text-gray-700 italic flex-grow leading-relaxed">
          "{content}"
        </p>

        <div className="relative z-10 mt-auto pt-4 sm:pt-5 flex text-yellow-500">
          {[...Array(5)].map((_, i) => (
            <svg
              key={i}
              xmlns="http://www.w3.org/2000/svg"
              className={`h-4 w-4 sm:h-5 sm:w-5 ${
                i < rating ? "text-yellow-500" : "text-gray-300"
              }`}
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

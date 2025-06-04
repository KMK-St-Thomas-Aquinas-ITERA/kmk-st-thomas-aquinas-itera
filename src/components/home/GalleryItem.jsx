// components/home/GalleryItem.jsx
import Image from "next/image";
import Link from "next/link";

export default function GalleryItem({ item }) {
  const { id, title, image, category, date } = item;

  return (
    <Link href={`/event/${id}`} className="block">
      <div className="relative overflow-hidden group rounded-lg aspect-square hover:scale-[1.03] transition-transform duration-300">
        {/* Overlay pada hover */}
        <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10 flex flex-col items-center justify-center p-2 sm:p-3">
          <span className="text-xs sm:text-sm text-white font-medium text-center line-clamp-2 mb-1">
            {title}
          </span>
          {date && (
            <span className="text-xs text-white/80 mb-1 sm:mb-2 text-center">
              {date}
            </span>
          )}
          {category && (
            <span className="px-2 py-1 bg-[#795900]/70 text-white text-xs rounded-full text-center truncate max-w-full">
              {category}
            </span>
          )}
        </div>

        {/* Image */}
        {image ? (
          <Image
            src={image}
            alt={title}
            width={400}
            height={400}
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
          />
        ) : (
          <div className="w-full h-full bg-gray-200 group-hover:scale-110 transition-transform duration-500 flex items-center justify-center">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-8 w-8 sm:h-10 sm:w-10 text-gray-400"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={1}
                d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
              />
            </svg>
          </div>
        )}
      </div>
    </Link>
  );
}

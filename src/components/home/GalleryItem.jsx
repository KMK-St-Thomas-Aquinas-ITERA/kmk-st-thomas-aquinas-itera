import Image from "next/image";
import Link from "next/link";

export default function GalleryItem({
  item,
  isAboveTheFold = false,
  prefetch = false,
  variant = "square",
}) {
  const { id, title, image, category, date, blurDataURL } = item;

  // Masonry variant classes for different aspect ratios
  const variantClasses = {
    tall: "aspect-[3/4]",
    square: "aspect-square",
    wide: "aspect-[4/3]",
  };

  return (
    <Link
      href={`/event/${id}`}
      className="block break-inside-avoid"
      prefetch={prefetch}
    >
      <div
        className={`
          relative overflow-hidden group rounded-2xl ${
            variantClasses[variant] || "aspect-square"
          }
          hover:scale-[1.02] transition-all duration-300 shadow-sm hover:shadow-lg
          [content-visibility:auto] [contain-intrinsic-size:400px]
        `}
      >
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10 flex flex-col items-center justify-end p-3 sm:p-4 will-change-transform">
          <span className="text-sm sm:text-base text-white font-semibold text-center line-clamp-2 mb-1">
            {title}
          </span>
          {date && (
            <span className="text-xs text-white/90 mb-2 text-center">
              {date}
            </span>
          )}
          {category && (
            <span className="px-3 py-1 bg-white/20 backdrop-blur-sm text-white text-xs rounded-full text-center truncate max-w-full">
              {category}
            </span>
          )}
        </div>

        {image ? (
          <Image
            src={image}
            alt={title}
            width={400}
            height={400}
            sizes="(min-width:1024px) 25vw, (min-width:640px) 33vw, 50vw"
            priority={isAboveTheFold}
            fetchPriority={isAboveTheFold ? "high" : "auto"}
            loading={isAboveTheFold ? "eager" : "lazy"}
            placeholder={blurDataURL ? "blur" : "empty"}
            blurDataURL={blurDataURL}
            className="w-full h-full object-cover will-change-transform group-hover:scale-110 transition-transform duration-500"
            style={{ backgroundColor: "#e5e7eb" }}
            quality={50}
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

// components/DoaCard.jsx
export default function DoaCard({ title, description }) {
    return (
      <div className="max-w-sm bg-white rounded-xl shadow-lg overflow-hidden transition-transform transform hover:scale-105 hover:shadow-2xl">
        <div className="relative">
          <img
            src="https://via.placeholder.com/400x200?text=Doa+Katolik" // Ganti dengan gambar doa yang sesuai
            alt={title}
            className="w-full h-48 object-cover rounded-t-xl transition-all duration-300 ease-in-out transform hover:scale-110"
          />
          <div className="absolute top-0 left-0 right-0 bottom-0 bg-gradient-to-t from-black via-transparent to-transparent rounded-t-xl opacity-40"></div>
        </div>
        <div className="p-6">
          <h2 className="text-2xl font-bold text-darkRed mb-4 hover:text-teal-600">{title}</h2>
          <p className="text-gray-600 text-base mb-6">{description}</p>
          <a
            href="#"
            className="inline-block text-teal-600 font-semibold text-lg hover:text-teal-800 transition-all duration-200"
          >
            Baca Selengkapnya
          </a>
        </div>
      </div>
    );
  }
  
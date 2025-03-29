// pages/kumpulan-doa/index.jsx
import DoaCard from '../../components/doaCard/DoaCard';

export default function KumpulanDoa() {
  const doaList = [
    {
      title: 'Doa Bapa Kami',
      description: 'Doa ini mengungkapkan penghormatan kepada Allah sebagai Bapa dan permohonan untuk kehidupan yang lebih baik.',
    },
    {
      title: 'Doa Salam Maria',
      description: 'Doa ini adalah doa pengagungan kepada Bunda Maria, ibu dari Yesus Kristus.',
    },
    {
      title: 'Doa Rosario',
      description: 'Doa Rosario adalah doa yang sangat penting dalam kehidupan spiritual umat Katolik yang berfokus pada kehidupan Yesus dan Maria.',
    },
    // Anda bisa menambahkan doa lainnya di sini
  ];

  return (
    <div className="min-h-screen bg-cream py-16"> {/* Background lebih soft dan senada dengan tema */}
      <div className="container mx-auto text-center px-6">
        <h1 className="text-4xl font-extrabold text-darkRed mb-6">Kumpulan Doa Katolik</h1>
        <p className="text-xl text-gray-700 mb-12">
          Temukan berbagai doa Katolik untuk membantu perjalanan iman Anda.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
          {doaList.map((doa, index) => (
            <DoaCard key={index} title={doa.title} description={doa.description} />
          ))}
        </div>
      </div>
    </div>
  );
}

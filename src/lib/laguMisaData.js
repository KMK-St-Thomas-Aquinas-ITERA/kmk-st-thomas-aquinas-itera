// // src\lib\laguMisaData.js

// /**
//  * Data lagu-lagu misa
//  */
// const laguMisa = [
//     {
//       id: "1",
//       nomorLagu: "232",
//       judul: "Jangan Lelah",
//       kategori: "Pembuka",
//       lirikPreview:
//         "Jangan lelah bekerja di ladang Tuhan\nWalau terik matahari menyengat...",
//       lirik: `Jangan lelah bekerja di ladang Tuhan
//   Walau terik matahari menyengat
//   Jangan lelah bermisi bagi Tuhan
//   Walau banyak orang menentang
  
//   Ingatlah selalu firman Tuhan
//   Yang telah memanggilmu
//   Untuk menjadi saksiNya
//   Di mana pun engkau berada
  
//   Tuaian memang banyak
//   Pekerja sangat sedikit
//   Berdoalah kepada Tuhan
//   Agar ada pekerja-pekerja baru`,
//     },
//     {
//       id: "2",
//       nomorLagu: "233",
//       judul: "Tuhan Kasihanilah Kami",
//       kategori: "Kyrie",
//       lirikPreview: "Tuhan kasihanilah kami\nKristus kasihanilah kami...",
//       lirik: `Tuhan kasihanilah kami
//   Kristus kasihanilah kami
//   Tuhan kasihanilah kami
  
//   Tuhan kasihanilah kami
//   Kristus kasihanilah kami
//   Tuhan kasihanilah kami`,
//     },
//     {
//       id: "3",
//       nomorLagu: "234",
//       judul: "Kemuliaan",
//       kategori: "Penutup",
//       lirikPreview: "Kemuliaan kepada Allah di surga\nDan damai di bumi...",
//       lirik: `Kemuliaan kepada Allah di surga
//   Dan damai di bumi kepada orang yang berkenan pada-Nya
//   Kami memuji Dikau
//   Kami meluhurkan Dikau
//   Kami menyembah Dikau
//   Kami memuliakan Dikau
//   Kami bersyukur kepada-Mu
//   Karena kemuliaan-Mu yang besar`,
//     },
//     {
//       id: "4",
//       nomorLagu: "235",
//       judul: "Syukur Kepada-Mu",
//       kategori: "Persembahan",
//       lirikPreview: "Syukur kepada-Mu Tuhan\nPencipta semesta...",
//       lirik: `Syukur kepada-Mu Tuhan
//   Pencipta semesta
//   Kau beri kemampuan
//   Kepada putra-Mu
  
//   Untuk mengolah bumi
//   Menjadi sumber hidup
//   Terima bahan persembahan
//   Yang kami olah ini`,
//     },
//     {
//       id: "5",
//       nomorLagu: "236",
//       judul: "Allah Maha Pengasih",
//       kategori: "Komuni",
//       lirikPreview: "Allah Maha Pengasih\nSentuh hatiku...",
//       lirik: `Allah Maha Pengasih
//   Sentuh hatiku
//   Ajarilah diriku
//   Menyayangi sesama
  
//   Ajarilah hatiku
//   Mengampuni sesama
//   Memaafkan kesalahannya
//   Seperti Engkau mengampuni diriku`,
//     },
//     {
//       id: "6",
//       nomorLagu: "237",
//       judul: "Bapa Kami",
//       kategori: "Bapa Kami",
//       lirikPreview: "Bapa kami yang ada di surga\nDimuliakanlah nama-Mu...",
//       lirik: `Bapa kami yang ada di surga
//   Dimuliakanlah nama-Mu
//   Datanglah kerajaan-Mu
//   Jadilah kehendak-Mu
//   Di atas bumi seperti di dalam surga
  
//   Berilah kami rezeki pada hari ini
//   Dan ampunilah kesalahan kami
//   Seperti kami pun mengampuni
//   Yang bersalah kepada kami
//   Dan janganlah masukkan kami ke dalam pencobaan
//   Tetapi bebaskanlah kami dari yang jahat
  
//   Amin`,
//     },
//     {
//       id: "7",
//       nomorLagu: "238",
//       judul: "Anak Domba Allah",
//       kategori: "Anak Domba Allah",
//       lirikPreview: "Anak domba Allah, yang menghapus dosa dunia...",
//       lirik: `Anak domba Allah, yang menghapus dosa dunia
//   Kasihanilah kami
//   Anak domba Allah, yang menghapus dosa dunia
//   Kasihanilah kami
//   Anak domba Allah, yang menghapus dosa dunia
//   Berilah kami damai`,
//     },
//     {
//       id: "8",
//       nomorLagu: "239",
//       judul: "Mazmur Tanggapan",
//       kategori: "Mazmur",
//       lirikPreview: "Tuhan adalah gembalaku\nTak kurang aku suatu apapun...",
//       lirik: `Tuhan adalah gembalaku
//   Tak kurang aku suatu apapun
//   Di padang yang hijau Ia menggembalakanku
//   Ke air yang tenang Ia menuntunku
//   Ia menyegarkan jiwaku
  
//   Tuhan adalah gembalaku
//   Segenap hidupku Ia tuntun
//   Sekalipun aku berjalan dalam lembah kekelaman
//   Aku tidak takut bahaya
//   Sebab Engkau besertaku`,
//     },
//     {
//       id: "9",
//       nomorLagu: "240",
//       judul: "Kudus",
//       kategori: "Komuni",
//       lirikPreview: "Kudus, kudus, kuduslah Tuhan\nAllah segala kuasa...",
//       lirik: `Kudus, kudus, kuduslah Tuhan
//   Allah segala kuasa
//   Surga dan bumi penuh kemuliaan-Mu
//   Terpujilah Engkau di surga
//   Diberkatilah yang datang dalam nama Tuhan
//   Terpujilah Engkau di surga`,
//     },
//     {
//       id: "10",
//       nomorLagu: "241",
//       judul: "Marilah Ya Roh Kudus",
//       kategori: "Pembuka",
//       lirikPreview: "Marilah ya Roh Kudus\nPenuhi hati umat-Mu...",
//       lirik: `Marilah ya Roh Kudus
//   Penuhi hati umat-Mu
//   Dan nyalakan api cinta kasih-Mu
//   Di dalam hati kami
  
//   Roh Kudus Penghibur
//   Roh Kudus Pencipta
//   Roh Kebijaksanaan
//   Tinggallah dalam hati kami`,
//     },
//     {
//       id: "11",
//       nomorLagu: "242",
//       judul: "Tuhan Trimalah Persembahan Kami",
//       kategori: "Persembahan",
//       lirikPreview: "Tuhan trimalah persembahan kami\nRoti dan anggur ini...",
//       lirik: `Tuhan trimalah persembahan kami
//   Roti dan anggur ini
//   Persembahan dari tangan-Mu
//   Yang kami terima
  
//   Kini kami persembahkan kembali
//   Pada-Mu ya Tuhan
//   Dan persembahan ini
//   Jadikanlah Tubuh dan Darah Putra-Mu`,
//     },
//     {
//       id: "12",
//       nomorLagu: "243",
//       judul: "Terima Kasih Ya Tuhanku",
//       kategori: "Penutup",
//       lirikPreview: "Terima kasih ya Tuhanku\nAtas segala rahmat-Mu...",
//       lirik: `Terima kasih ya Tuhanku
//   Atas segala rahmat-Mu
//   Terima kasih atas kasih-Mu
//   Yang Kau limpahkan padaku
  
//   Terima kasih Kau mengasihi
//   Tiap waktu tiap hari
//   Terima kasih atas karunia
//   Yang Kau sediakan bagiku`,
//     },
//     {
//       id: "13",
//       nomorLagu: "244",
//       judul: "Gloria",
//       kategori: "Kyrie",
//       lirikPreview: "Gloria, gloria, in excelsis Deo\nGloria, gloria, alleluia, alleluia...",
//       lirik: `Gloria, gloria, in excelsis Deo
//   Gloria, gloria, alleluia, alleluia
  
//   Terpujilah Allah di tempat yang mahatinggi
//   dan damai sejahtera bagi manusia yang berkenan kepada-Nya
  
//   Kami memuji Dikau
//   Kami meluhurkan Dikau
//   Kami menyembah Dikau
//   Kami memuliakan Dikau`,
//     },
//     {
//       id: "14",
//       nomorLagu: "245",
//       judul: "Pujilah Tuhan Hai Jiwaku",
//       kategori: "Mazmur",
//       lirikPreview: "Pujilah Tuhan hai jiwaku\nPujilah nama-Nya yang kudus...",
//       lirik: `Pujilah Tuhan hai jiwaku
//   Pujilah nama-Nya yang kudus
//   Pujilah Tuhan hai jiwaku
//   Jangan lupakan kebaikan-Nya
  
//   Dia mengampuni kesalahanmu
//   Dia menyembuhkan penyakitmu
//   Dia menebus nyawamu dari lubang kubur
//   Dia memahkotaimu dengan kasih setia dan rahmat`,
//     },
//     {
//       id: "15",
//       nomorLagu: "246",
//       judul: "O Yesus Rajaku",
//       kategori: "Komuni",
//       lirikPreview: "O Yesus Rajaku\nTuhan dan Juru Selamatku...",
//       lirik: `O Yesus Rajaku
//   Tuhan dan Juru Selamatku
//   Kusambut Engkau dalam hatiku
//   Kusambut dengan iman dan cinta
  
//   Tinggallah sertaku
//   Tinggallah selamanya
//   Buatlah hatiku rumah-Mu
//   Yang Kau sukai tinggal di dalamnya`,
//     },
//     {
//       id: "16",
//       nomorLagu: "247",
//       judul: "Segala Bangsa Pujilah Allah",
//       kategori: "Pembuka",
//       lirikPreview: "Segala bangsa pujilah Allah\nNyanyikanlah dengan sukacita...",
//       lirik: `Segala bangsa pujilah Allah
//   Nyanyikanlah dengan sukacita
//   Sorak-sorailah bagi-Nya dengan kidung bergemar
//   Sorak-sorailah bagi-Nya mari bermazmur
  
//   Agungkanlah Allah dalam pujian
//   Sempurnakanlah syukur padanya
//   Segala yang bernapas pujilah nama-Nya
//   Segala yang bernapas mari bermazmur`,
//     },
//     {
//       id: "17",
//       nomorLagu: "248",
//       judul: "Damai Sejahtera",
//       kategori: "Bapa Kami",
//       lirikPreview: "Damai sejahtera Tuhan beserta kita\nAlleluia, alleluia...",
//       lirik: `Damai sejahtera Tuhan beserta kita
//   Alleluia, alleluia
  
//   Damai sejahtera Tuhan tinggal di hati kita
//   Alleluia, alleluia
  
//   Damai sejahtera yang Tuhan b'rikan
//   Tak seperti yang diberikan dunia
//   Alleluia, alleluia`,
//     },
//     {
//       id: "18",
//       nomorLagu: "249",
//       judul: "Maria Bunda Allah",
//       kategori: "Penutup",
//       lirikPreview: "Maria bunda Allah\nDoakanlah kami...",
//       lirik: `Maria bunda Allah
//   Doakanlah kami
//   Yang berlindung padamu
//   Maria tiada ternoda
  
//   Ave, ave, ave Maria
//   Ave, ave, ave Maria
  
//   Maria kau bersahaja
//   Doakanlah kami
//   Yang hadir bersama
//   Agar menjadi bersahaja`,
//     },
//     {
//       id: "19",
//       nomorLagu: "250",
//       judul: "Pakailah Aku",
//       kategori: "Persembahan",
//       lirikPreview: "Pakailah aku, pakailah aku\nSebagai alat dalam tangan-Mu...",
//       lirik: `Pakailah aku, pakailah aku
//   Sebagai alat dalam tangan-Mu
//   Tiada kuingin menyimpan sesuatu
//   Yang berguna bagi kerajaan-Mu
  
//   Pakailah aku, pakailah aku
//   Genggamlah tanganku dan tuntun langkahku
//   Agar selalu hidup di dalam-Mu
//   Dan menjadi berkat bagi sesamaku`,
//     },
//     {
//       id: "20",
//       nomorLagu: "251",
//       judul: "Agnus Dei",
//       kategori: "Anak Domba Allah",
//       lirikPreview: "Agnus Dei, qui tollis peccata mundi\nMiserere nobis...",
//       lirik: `Agnus Dei, qui tollis peccata mundi
//   Miserere nobis
  
//   Agnus Dei, qui tollis peccata mundi
//   Miserere nobis
  
//   Agnus Dei, qui tollis peccata mundi
//   Dona nobis pacem`,
//     },
//   ];
  
//   /**
//    * Koleksi kategori lagu misa
//    */
//   export const categories = [
//     "Pembuka",
//     "Persembahan",
//     "Komuni",
//     "Penutup",
//     "Mazmur",
//     "Kyrie",
//     "Bapa Kami",
//     "Anak Domba Allah",
//   ];
  
//   /**
//    * Daftar lengkap lagu
//    */
//   export const allLagu = laguMisa;
  
//   const laguMisaData = {
//     categories,
//     allLagu
//   };
  
//   export default laguMisaData;
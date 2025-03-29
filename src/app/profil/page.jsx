'use client';

export default function Home() {
  return (
    <div className="bg-[#FFF8EB] px-4 md:px-0">
      <div className="max-w-screen-2xl mx-auto py-8 md:px-0">
        {/* Slide Gambar dan Button Sosmed */}
        <div className="grid grid-cols-1 md:grid-cols-1">
          {/* Section 1: Sejarah */}
          <div className="bg-[url('/bg-sejarah.png')] bg-cover h-96 items-center">
            <div className="bg-black bg-opacity-60 flex flex-col justify-center h-full p-8 text-white">
              <div className="flex justify-center items-center font-bold font-poppins text-lg md:text-4xl">
                <p>Sejarah</p>
              </div>
              <div className="text-justify font-poppins text-white my-auto leading-relaxed text-xs md:text-lg">
                <p>Sejarah adalah studi tentang masa lalu, khususnya bagaimana kaitannya dengan manusia. Sejarah meneliti peristiwa, orang, dan masyarakat di masa lampau, dan berusaha memahami bagaimana mereka hidup, apa yang mereka lakukan, dan bagaimana mereka berpikir. 
  Sejarah juga menyelidiki bagaimana peristiwa dan perubahan di masa lalu telah membentuk dunia yang kita tinggali saat ini.</p>
              </div>
            </div>
          </div>

          {/* Section 2: Visi */}
          <div className="bg-[url('/bg-sejarah.png')] bg-cover h-96">
            <div className="bg-black bg-opacity-60 flex flex-col justify-center h-full p-8 text-white">
              <div className="flex justify-center items-center font-bold font-poppins text-lg md:text-4xl">
            <p>Visi</p>
              </div>
              <div className="text-justify font-poppins text-white my-auto leading-relaxed text-xs md:text-lg">
                <p>Sejarah adalah studi tentang masa lalu, khususnya bagaimana kaitannya dengan manusia. Sejarah meneliti peristiwa, orang, dan masyarakat di masa lampau, dan berusaha memahami bagaimana mereka hidup, apa yang mereka lakukan, dan bagaimana mereka berpikir. 
  Sejarah juga menyelidiki bagaimana peristiwa dan perubahan di masa lalu telah membentuk dunia yang kita tinggali saat ini.</p>
              </div>
            </div>
          </div>

          {/* Section 3: Misi */}
          <div className="bg-[url('/bg-sejarah.png')] bg-cover h-96">
            <div className="bg-black bg-opacity-60 flex flex-col justify-center h-full p-8 text-white">
              <div className="flex justify-center items-center font-bold font-poppins text-lg md:text-4xl">
                <p>Misi</p>
              </div>
              <div className="text-justify font-poppins text-white my-auto leading-relaxed text-xs md:text-lg">
                <p>Sejarah adalah studi tentang masa lalu, khususnya bagaimana kaitannya dengan manusia. Sejarah meneliti peristiwa, orang, dan masyarakat di masa lampau, dan berusaha memahami bagaimana mereka hidup, apa yang mereka lakukan, dan bagaimana mereka berpikir. 
  Sejarah juga menyelidiki bagaimana peristiwa dan perubahan di masa lalu telah membentuk dunia yang kita tinggali saat ini.</p>
              </div>
            </div>
          </div>
        </div>

        {/* Section: Struktur Kepengurusan */}
        <div className="text-center py-8">
          <h1 className="font-poppins font-bold text-black  text-lg xl:text-3xl lg:text-2xl ">STRUKTUR KEPENGURUSAN</h1>
      
          <a className="flex flex-col md:flex-col gap-5 pt-6 items-center justify-center px-10" href="/kepengurusan">
          <button className="w-auto bg-[#FFDF9E] rounded-full px-6 py-3 text-sm xl:text-lg lg:text-base text-black outline outline-black outline-2 transition-all hover:bg-[#8e7d59] hover:text-white">Kepengurusan 2019 / 2020</button>
          <button className="w-auto bg-[#FFDF9E] rounded-full px-6 py-3 text-sm xl:text-lg lg:text-base text-black outline outline-black outline-2 transition-all hover:bg-[#8e7d59] hover:text-white">Kepengurusan 2020 / 2021</button>
          <button className="w-auto bg-[#FFDF9E] rounded-full px-6 py-3 text-sm xl:text-lg lg:text-base text-black outline outline-black outline-2 transition-all hover:bg-[#8e7d59] hover:text-white">Kepengurusan 2021 / 2022</button>
          <button className="w-auto bg-[#FFDF9E] rounded-full px-6 py-3 text-sm xl:text-lg lg:text-base text-black outline outline-black outline-2 transition-all hover:bg-[#8e7d59] hover:text-white">Kepengurusan 2022 / 2023</button>
          <button className="w-auto bg-[#FFDF9E] rounded-full px-6 py-3 text-sm xl:text-lg lg:text-base text-black outline outline-black outline-2 transition-all hover:bg-[#8e7d59] hover:text-white">Kepengurusan 2023 / 2024</button>
          </a>
        </div>
      </div>
    </div>
  );
}

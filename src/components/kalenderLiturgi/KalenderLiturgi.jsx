import React from 'react'

function KalenderLiturgi() {
  return (
    <div className="rounded-3xl md:w-full mb-7 bg-[#FFC700] font-poppins outline outline-black outline-2 shadow-xl">
        <div className="flex flex-col p-3">
        <h1 className="font-bold text-3xl text-center">Kalender Liturgi Hari ini</h1>
        <p href="https://imankatolik.or.id" className="text-s text-center mt-2">sumber: imankatolik.or.id</p>
        </div>

        <div className="w-full h-[3px] bg-black"></div>

        <div className="p-2 w-full">
        <a className="flex items-center justify-center" href="http://www.imankatolik.or.id/kal_tgl_link.php" target="_blank">
            <img className="h-6" border="0" src="http://www.imankatolik.or.id/kal_tgl_img.php"/>
        </a>

        </div>
        
        <div className="w-full h-[3px] bg-black"></div>

        <div className="p-5">
            <a className="flex  items-center justify-center" href="http://www.imankatolik.or.id/kal_tgl_link.php" target="_blank">
            <img className="h-10" border="0" src="http://www.imankatolik.or.id/kal_perayaan_img.php"/>
            </a>
            <a className="flex pt-5  items-center justify-center" href="http://www.imankatolik.or.id/kal_alkitab_link.php" target="_blank">
            <img className="h-16" border="0" src="http://www.imankatolik.or.id/kal_alkitab_img.php" />
            </a>
        </div>

        <div className="w-full h-[3px] bg-black"></div>
        <div className="p-2">
        <a className="flex items-center justify-center font-poppins font-bold underline text-sm" href="http://www.imankatolik.or.id/kalender.php" target="_blank">
            Kalender bulan ini
        </a>
        </div>
    </div>
  )
}

export default KalenderLiturgi

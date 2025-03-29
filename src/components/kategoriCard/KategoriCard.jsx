import React from 'react'

function KategoriCard() {
  return (
    <div className="rounded-xl w-full bg-[#FFDF9E] font-poppins outline mb-8 outline-black outline-2">
        <h1 className="font-bold text-2xl text-center p-5">Kategori</h1>
        {/* garis pembatas */}
        <div className="w-full h-[3px] bg-black"/> 

        <div className="flex flex-col gap-3 p-3 font-bold">
        <div className="flex gap-3"> 
            <button className="bg-[#E7C681] rounded-xl outline outline-black outline-2 px-3">#UTS</button>
            <div className="bg-[#FFDF9E] rounded-xl outline outline-black outline-2 px-3">10</div>
        </div>
        <div className="flex gap-3"> 
            <button className="bg-[#E7C681] rounded-xl outline outline-black outline-2 px-3">#UMUM</button>
            <div className="bg-[#FFDF9E] rounded-xl outline outline-black outline-2 px-3">8</div>
        </div>
        <div className="flex gap-3"> 
            <button className="bg-[#E7C681] rounded-xl outline outline-black outline-2 px-3">#PEMIRA</button>
            <div className="bg-[#FFDF9E] rounded-xl outline outline-black outline-2 px-3">2</div>
        </div>
        <div className="flex gap-3"> 
            <button className="bg-[#E7C681] rounded-xl outline outline-black outline-2 px-3">#PASKAH</button>
            <div className="bg-[#FFDF9E] rounded-xl outline outline-black outline-2 px-3">3</div>
        </div>
        </div>
    </div>
  )
}

export default KategoriCard

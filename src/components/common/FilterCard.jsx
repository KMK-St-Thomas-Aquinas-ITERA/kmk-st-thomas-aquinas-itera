import React from "react";

function KategoriCard() {
  return (
    <div className="overflow-x-auto rounded-xl max-w-screen-xl font-poppins justify-center">
      <div className="flex flex-row gap-3 py-3 px-1 font-normal text-xs md:text-lg">
        <div className="flex gap-3">
          <button className="bg-gray-300 rounded-xl outline outline-0 px-3 focus:outline-2 py-1 transition-all hover:bg-[#E7C681] focus:bg-[#E7C681] ">
            #UMUM
          </button>
        </div>
        <div className="flex gap-3">
          <button className="bg-gray-300 rounded-xl outline outline-0 px-3 focus:outline-2 transition-all hover:bg-[#E7C681] focus:bg-[#E7C681]">
            #UTS
          </button>
        </div>
        <div className="flex gap-3">
          <button className="bg-gray-300 rounded-xl outline outline-0 px-3 focus:outline-2 transition-all hover:bg-[#E7C681] focus:bg-[#E7C681]">
            #PEMIRA
          </button>
        </div>
        <div className="flex gap-3">
          <button className="bg-gray-300 rounded-xl outline outline-0 px-3 focus:outline-2 transition-all hover:bg-[#E7C681] focus:bg-[#E7C681]">
            #PASKAH
          </button>
        </div>
      </div>
    </div>
  );
}

export default KategoriCard;

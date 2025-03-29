import React, { useState } from 'react';

const categories = [
  { name: 'UTS', count: 10 },
  { name: 'UMUM', count: 8 },
  { name: 'PEMIRA', count: 2 },
  { name: 'PASKAH', count: 3 }
];

function KategoriCardMobile() {
  const [selectedCategory, setSelectedCategory] = useState(null);

  const handleCategoryClick = (categoryName) => {
    setSelectedCategory(categoryName === selectedCategory ? null : categoryName);
    // Here you can implement logic to filter content based on the selected category
    // For demonstration, let's log the selected category to console
    console.log("Selected category:", categoryName);
  };

  return (
    <div className="rounded-xl w-full bg-[#FFDF9E] font-poppins outline outline-black outline-4">
      <h1 className="font-bold text-2xl text-center p-5">Kategori</h1>
      {/* Garis pembatas */}
      <div className="w-full h-[3px] bg-black" />

      <div className="flex flex-col gap-3 p-3 font-bold">
        {categories.map((category, index) => (
          <div className="flex items-center justify-between gap-3" key={index}>
            <button
              className={`bg-[#E7C681] rounded-xl outline outline-black outline-2 px-3 ${selectedCategory === category.name ? 'bg-gray-300' : ''}`}
              onClick={() => handleCategoryClick(category.name)}
            >
              {`#${category.name}`}
            </button>
            <div className="bg-[#FFDF9E] rounded-xl outline outline-black outline-2 px-3">
              {category.count}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default KategoriCardMobile;

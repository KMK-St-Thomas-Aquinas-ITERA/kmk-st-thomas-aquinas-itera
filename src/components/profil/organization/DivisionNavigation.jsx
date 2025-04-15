import React from 'react';

const DivisionNavigation = ({ divisions, activeDivision, onDivisionChange }) => {
  if (!divisions || divisions.length === 0) return null;

  return (
    <div className="divisions-navigation mb-6">
      <h3 className="text-base md:text-lg font-medium text-secondary mb-3 text-center">
        Divisi
      </h3>
      <div className="overflow-x-auto pb-2">
        <div className="flex flex-nowrap justify-center min-w-min gap-2 md:gap-3 mx-auto max-w-full">
          {divisions.map((div) => (
            <button
              key={div.id}
              className={`px-3 py-1.5 rounded-full text-xs md:text-sm font-medium transition-all whitespace-nowrap ${
                activeDivision === div.id
                  ? "bg-secondary text-white shadow-md"
                  : "bg-gray-50 text-gray-700 hover:bg-gray-100"
              }`}
              onClick={() => onDivisionChange(div.id)}
            >
              {div.name}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default DivisionNavigation;


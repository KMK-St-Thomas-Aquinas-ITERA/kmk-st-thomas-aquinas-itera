import React from 'react';

const PeriodToggle = ({ activePeriod, handlePeriodChange, periods }) => {
  return (
    <div className="period-toggle mb-8 md:mb-10">
      <div className="flex flex-col md:flex-row justify-center items-center gap-4">
        <p className="text-gray-700 font-medium">
          Pilih Periode Kepengurusan:
        </p>
        <div className="flex p-1 bg-gray-100 rounded-xl ">
          {[...periods].reverse().map((period) => (
            <button
              key={period.id}
              className={`period-btn px-4 py-2 rounded-lg text-sm md:text-base font-medium transition-all cursor-pointer ${
                activePeriod === period.id
                  ? "bg-white shadow-md text-primary"
                  : "text-gray-600 hover:bg-gray-200"
              }`}
              onClick={() => handlePeriodChange(period.id)}
            >
              {period.label}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default PeriodToggle;
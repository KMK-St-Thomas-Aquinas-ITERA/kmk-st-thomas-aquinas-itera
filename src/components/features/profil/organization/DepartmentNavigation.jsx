import React from 'react';

const DepartmentNavigation = ({ departments, activeDepartment, onDepartmentChange }) => {
  return (
    <div className="departments-navigation mb-8">
      <h3 className="text-lg md:text-xl font-semibold text-primary mb-4 text-center">
        Departemen & Badan
      </h3>
      <div className="overflow-x-auto pb-2">
        <div className="flex flex-nowrap justify-center min-w-min gap-2 md:gap-3 mx-auto max-w-full">
          {departments.map((dept) => (
            <button
              key={dept.id}
              className={`px-3 py-2 rounded-full text-xs md:text-sm font-medium transition-all whitespace-nowrap cursor-pointer ${
                activeDepartment === dept.id
                  ? "bg-primary text-white shadow-md"
                  : "bg-gray-100 text-gray-700 hover:bg-gray-200"
              }`}
              onClick={() => onDepartmentChange(dept.id)}
            >
              {dept.name}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default DepartmentNavigation;
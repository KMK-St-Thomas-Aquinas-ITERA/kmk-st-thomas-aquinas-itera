import React from 'react';

const StaffList = ({ staffNames, title = "Staf" }) => {
  if (!staffNames || staffNames.length === 0) return null;
  
  return (
    <div className="staff-list mt-4 bg-gray-50 rounded-lg p-4">
      <h4 className="text-sm text-gray-600 mb-2 font-medium">{title}:</h4>
      <div className="flex flex-wrap gap-2">
        {staffNames.map((name, index) => (
          <div 
            key={index} 
            className="staff-tag bg-white px-2 py-1 rounded-full text-xs text-gray-700 border border-gray-200 shadow-sm"
          >
            {name}
          </div>
        ))}
      </div>
    </div>
  );
};

export default StaffList;
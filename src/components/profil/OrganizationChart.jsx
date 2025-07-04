import React from 'react';
import MemberCard from './MemberCard';

const OrganizationChart = ({ boardMembers, activePeriod, handleCardClick, isCurrent = false }) => {
  return (
    <div className={`organigram bg-white rounded-xl shadow-lg p-4 md:p-8 org-period ${
      activePeriod ? "org-period-active" : "hidden"
    }`}>
      <div className="period-banner flex justify-between items-center mb-8 border-b border-gray-100 pb-4">
        <h3 className="text-xl md:text-2xl font-bold text-primary">
          Kepengurusan {activePeriod && activePeriod.replace('-', '/')}
        </h3>
        <div className={`period-label ${isCurrent ? "bg-primary/10 text-primary" : "bg-gray-100 text-gray-700"} px-3 py-1 rounded-full text-sm font-medium`}>
          {isCurrent ? "Periode Terkini" : "Periode Sebelumnya"}
        </div>
      </div>

      
      <div className="org-chart">
        {/* Ketua (Paling Atas) */}
        <div className="flex justify-center mb-10 md:mb-16">
          <MemberCard 
            member={boardMembers.chairman}
            type="chairman"
            onClick={handleCardClick}
          />
        </div>

        {/* Connecting Line dengan desain ornamental */}
        <div className="connecting-line-container">
          <div className="connecting-line h-16 md:h-20 w-1 bg-primary mx-auto mb-2 relative">
            <div className="connecting-ornament absolute -top-2 left-1/2 transform -translate-x-1/2 w-4 h-4 md:w-5 md:h-5 rounded-full bg-primary"></div>
            <div className="connecting-ornament absolute bottom-0 left-1/2 transform -translate-x-1/2 w-4 h-4 md:w-5 md:h-5 rounded-full bg-primary"></div>
          </div>
        </div>

        {/* Kepala Departemen */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-8 mb-10 md:mb-16">
          {boardMembers.heads.map((head, index) => (
            <MemberCard 
              key={index}
              member={head}
              type="head"
              onClick={handleCardClick}
            />
          ))}
        </div>

        {/* Connecting Lines dengan desain ornamental */}
        <div className="connecting-lines-container mb-8 md:mb-12">
          <div className="connecting-lines flex justify-center">
            <div className="w-3/4 h-1 bg-secondary relative">
              <div className="absolute top-1/2 left-0 transform -translate-y-1/2 w-2 h-2 md:w-3 md:h-3 rounded-full bg-secondary"></div>
              <div className="absolute top-1/2 right-0 transform -translate-y-1/2 w-2 h-2 md:w-3 md:h-3 rounded-full bg-secondary"></div>
            </div>
          </div>
        </div>

        {/* Anggota Departemen */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3 md:gap-6">
          {boardMembers.members.map((member, index) => (
            <MemberCard 
              key={index}
              member={member}
              type="member"
              onClick={handleCardClick}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default OrganizationChart;
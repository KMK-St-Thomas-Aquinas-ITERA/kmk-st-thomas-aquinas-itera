import React, { useState } from 'react';
import PeriodToggle from '../../../components/profil/PeriodToggle';
import OrganizationStructure from '../organization/OrganizationStructure';
import MemberDetailModal from '../organization/MemberDetailModal';
import { availablePeriods, boardMembers20252026 } from '../../../lib/boardMembers';
import { boardMembers20242025 } from '../../../lib/boardMembers20242025';

const OrganizationsSection = () => {
  const [activePeriod, setActivePeriod] = useState("2025-2026");
  const [selectedMember, setSelectedMember] = useState(null);
  
  // Handle period change
  const handlePeriodChange = (period) => {
    setActivePeriod(period);
  };
  
  // Handle member click
  const handleMemberClick = (member) => {
    setSelectedMember(member);
  };
  
  // Close modal
  const handleCloseModal = () => {
    setSelectedMember(null);
  };
  
  // Get current board data based on active period
  const getCurrentBoardData = () => {
    switch(activePeriod) {
      case "2026-2027":
        return boardMembers20242025;
      case "2025-2026":
        return boardMembers20252026;
      default:
        return boardMembers20242025;
    }
  };
  
  return (
    <section className="mb-12 md:mb-16">
      <h2 className="section-title text-3xl md:text-4xl font-bold text-primary mb-6 md:mb-10 text-center">
        Struktur Organisasi
      </h2>
      
      <div className="text-center mb-6 md:mb-10 max-w-3xl mx-auto px-4">
        <p className="text-gray-700 text-base md:text-lg">
          Kepengurusan KMK St. Thomas Aquinas dijalankan oleh mahasiswa-mahasiswa 
          dengan semangat pelayanan dan dedikasi tinggi. Berikut adalah struktur 
          kepengurusan organisasi kami.
        </p>
      </div>
      
      {/* Period Toggle */}
      <PeriodToggle 
        activePeriod={activePeriod}
        handlePeriodChange={handlePeriodChange}
        periods={availablePeriods}
      />
      
      {/* Member Detail Modal */}
      <MemberDetailModal 
        member={selectedMember}
        onClose={handleCloseModal}
      />
      
      {/* Organization Structure */}
      <div className="bg-white rounded-xl shadow-lg p-4 md:p-8 max-w-6xl mx-auto">
        <OrganizationStructure 
          boardData={getCurrentBoardData()}
          onMemberClick={handleMemberClick}
        />
      </div>
    </section>
  );
};

export default OrganizationsSection;
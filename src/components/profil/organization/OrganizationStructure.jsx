import React, { useState, useEffect } from 'react';
import OrganizationHierarchyCard from './OrganizationHierarchyCard ';
import DepartmentNavigation from './DepartmentNavigation';
import DivisionNavigation from './DivisionNavigation';
import anime from 'animejs/lib/anime.es.js';

const OrganizationStructure = ({ boardData, onMemberClick }) => {
  const [activeDepartment, setActiveDepartment] = useState('');
  const [activeDivision, setActiveDivision] = useState('');
  
  // Set first department as active by default
  useEffect(() => {
    if (boardData && boardData.departments && boardData.departments.length > 0) {
      setActiveDepartment(boardData.departments[0].id);
      // Set first division as active by default if available
      const firstDept = boardData.departments[0];
      if (firstDept.divisions && firstDept.divisions.length > 0) {
        setActiveDivision(firstDept.divisions[0].id);
      } else {
        setActiveDivision('');
      }
    }
  }, [boardData]);

  // Animation on department/division change
  useEffect(() => {
    anime({
      targets: '.department-section, .division-section',
      opacity: [0, 1],
      translateY: [20, 0],
      easing: 'easeOutExpo',
      duration: 500
    });
  }, [activeDepartment, activeDivision]);

  const handleDepartmentChange = (deptId) => {
    setActiveDepartment(deptId);
    
    // Reset division when changing department
    const department = boardData.departments.find(d => d.id === deptId);
    if (department && department.divisions && department.divisions.length > 0) {
      setActiveDivision(department.divisions[0].id);
    } else {
      setActiveDivision('');
    }
  };

  const handleDivisionChange = (divId) => {
    setActiveDivision(divId);
  };

  if (!boardData) return <div className="text-center py-8">Loading...</div>;

  // Find active department
  const activeDepartmentData = boardData.departments.find(d => d.id === activeDepartment);
  
  // Find active division if applicable
  const activeDivisionData = activeDepartmentData?.divisions?.find(d => d.id === activeDivision);

  return (
    <div className="organization-structure">
      {/* Top Leadership Structure */}
      <div className="top-leadership mb-12">
        {/* Chairman */}
        <div className="mb-6">
          <OrganizationHierarchyCard 
            member={boardData.chairman} 
            type="chairman" 
            onClick={onMemberClick}
          />
        </div>
        
        {/* Connecting Line */}
                    <div className="connecting-line h-8 w-1 bg-primary mx-auto mb-6 relative">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-3 h-3 rounded-full bg-primary"></div>
          <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-3 h-3 rounded-full bg-primary"></div>
        </div>
        
        {/* Secretary General */}
        <div className="mb-6">
          <OrganizationHierarchyCard 
            member={boardData.secretary_general} 
            type="secretary-general" 
            onClick={onMemberClick}
          />
        </div>
        
        {/* Connecting Line */}
        <div className="connecting-line h-8 w-1 bg-secondary mx-auto mb-6 relative">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-3 h-3 rounded-full bg-secondary"></div>
          <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-3 h-3 rounded-full bg-secondary"></div>
        </div>
        
        {/* Core Team (4 jabatan) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-10">
          {boardData.core_team.map((member, idx) => (
            <OrganizationHierarchyCard
              key={idx}
              member={member}
              type="core-team"
              onClick={onMemberClick}
            />
          ))}
        </div>
      </div>
      
      {/* Department Navigation */}
      <DepartmentNavigation 
        departments={boardData.departments}
        activeDepartment={activeDepartment}
        onDepartmentChange={handleDepartmentChange}
      />
      
      {/* Active Department Section */}
      {activeDepartmentData && (
        <div className="department-section mb-8 bg-white rounded-xl shadow-lg p-4 md:p-6">
          <div className="department-header mb-6">
            <div className="flex flex-col md:flex-row md:items-center gap-4 mb-4">
              <OrganizationHierarchyCard
                member={activeDepartmentData.head}
                type="department-head"
                onClick={onMemberClick}
              />
              
              {/* Only show secretary if exists */}
              {activeDepartmentData.secretary && (
                <OrganizationHierarchyCard
                  member={activeDepartmentData.secretary}
                  type="default"
                  onClick={onMemberClick}
                />
              )}
            </div>
            
            {/* Department Staff */}
            {activeDepartmentData.staff && activeDepartmentData.staff.length > 0 && (
              <div className="staff-grid grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3 mt-4">
                <h4 className="text-sm text-gray-600 mb-2 font-medium col-span-full">
                  Staf {activeDepartmentData.name}:
                </h4>
                {activeDepartmentData.staff.map((staffMember, idx) => (
                  <OrganizationHierarchyCard
                    key={idx}
                    member={staffMember}
                    type="staff"
                    onClick={onMemberClick}
                  />
                ))}
              </div>
            )}
          </div>
          
          {/* Division Navigation if applicable */}
          {activeDepartmentData.divisions && activeDepartmentData.divisions.length > 0 && (
            <>
              <div className="divider h-px bg-gray-200 my-6"></div>
              
              <DivisionNavigation 
                divisions={activeDepartmentData.divisions}
                activeDivision={activeDivision}
                onDivisionChange={handleDivisionChange}
              />
              
              {/* Active Division Section */}
              {activeDivisionData && (
                <div className="division-section mt-6 bg-gray-50 rounded-lg p-4 md:p-6">
                  <div className="flex flex-col gap-4">
                    <OrganizationHierarchyCard
                      member={activeDivisionData.head}
                      type="division-head"
                      onClick={onMemberClick}
                    />
                    
                    {/* Division Staff */}
                    {activeDivisionData.staff && activeDivisionData.staff.length > 0 && (
                      <div className="staff-grid grid grid-cols-1 md:grid-cols-2 gap-3 mt-2">
                        <h4 className="text-sm text-gray-600 mb-2 font-medium col-span-full">
                          Staf {activeDivisionData.name}:
                        </h4>
                        {activeDivisionData.staff.map((staffMember, idx) => (
                          <OrganizationHierarchyCard
                            key={idx}
                            member={staffMember}
                            type="staff"
                            onClick={onMemberClick}
                          />
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              )}
            </>
          )}
        </div>
      )}
    </div>
  );
};

export default OrganizationStructure; 
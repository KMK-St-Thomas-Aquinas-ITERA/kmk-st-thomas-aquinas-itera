import React, { useState, useEffect, memo } from "react";
import OrganizationHierarchyCard from "./OrganizationHierarchyCard ";
import DepartmentNavigation from "./DepartmentNavigation";
import DivisionNavigation from "./DivisionNavigation";

const OrganizationStructure = memo(({ boardData, onMemberClick }) => {
  const [activeDepartment, setActiveDepartment] = useState("");
  const [activeDivision, setActiveDivision] = useState("");

  useEffect(() => {
    if (
      boardData &&
      boardData.departments &&
      boardData.departments.length > 0
    ) {
      setActiveDepartment(boardData.departments[0].id);

      const firstDept = boardData.departments[0];
      if (firstDept.divisions && firstDept.divisions.length > 0) {
        setActiveDivision(firstDept.divisions[0].id);
      } else {
        setActiveDivision("");
      }
    }
  }, [boardData]);

  useEffect(() => {
    const deptSection = document.querySelector(".department-section");
    const divSection = document.querySelector(".division-section");

    if (deptSection) {
      deptSection.style.opacity = 0;
      deptSection.style.transform = "translateY(20px)";

      setTimeout(() => {
        deptSection.style.opacity = 1;
        deptSection.style.transform = "translateY(0)";
      }, 50);
    }

    if (divSection) {
      divSection.style.opacity = 0;
      divSection.style.transform = "translateY(20px)";

      setTimeout(() => {
        divSection.style.opacity = 1;
        divSection.style.transform = "translateY(0)";
      }, 100);
    }
  }, [activeDepartment, activeDivision]);

  const handleDepartmentChange = (deptId) => {
    setActiveDepartment(deptId);

    const department = boardData.departments.find((d) => d.id === deptId);
    if (department && department.divisions && department.divisions.length > 0) {
      setActiveDivision(department.divisions[0].id);
    } else {
      setActiveDivision("");
    }
  };

  const handleDivisionChange = (divId) => {
    setActiveDivision(divId);
  };

  if (!boardData) return <div className="text-center py-8">Loading...</div>;

  const activeDepartmentData = boardData.departments.find(
    (d) => d.id === activeDepartment
  );
  const activeDivisionData = activeDepartmentData?.divisions?.find(
    (d) => d.id === activeDivision
  );

  return (
    <div className="organization-structure relative">
      {boardData.namaKepengurusan && (
        <header className="w-full max-w-md mx-auto text-center pt-4 pb-10 px-4">
          <p className="text-xs sm:text-[13px] font-medium text-[#795900] mb-2">
            Kabinet Kepengurusan
          </p>
          <div className="flex items-center justify-center gap-4">
            <span aria-hidden="true" className="h-px flex-1 bg-[#261A00]/15" />
            <h3 className="font-playfair text-2xl sm:text-3xl font-medium text-[#261A00] leading-tight whitespace-nowrap">
              {boardData.namaKepengurusan}
            </h3>
            <span aria-hidden="true" className="h-px flex-1 bg-[#261A00]/15" />
          </div>
        </header>
      )}
      <div className="top-leadership mb-12">
        <div className="mb-6">
          <OrganizationHierarchyCard
            member={boardData.chairman}
            type="chairman"
            onClick={onMemberClick}
          />
        </div>

        <div className="connecting-line h-8 w-1 bg-primary mx-auto mb-6 relative">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-3 h-3 rounded-full bg-primary"></div>
          <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-3 h-3 rounded-full bg-primary"></div>
        </div>

        <div className="mb-6">
          <OrganizationHierarchyCard
            member={boardData.secretary_general}
            type="secretary-general"
            onClick={onMemberClick}
          />
        </div>

        <div className="connecting-line h-8 w-1 bg-secondary mx-auto mb-6 relative">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-3 h-3 rounded-full bg-secondary"></div>
          <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-3 h-3 rounded-full bg-secondary"></div>
        </div>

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

      <DepartmentNavigation
        departments={boardData.departments}
        activeDepartment={activeDepartment}
        onDepartmentChange={handleDepartmentChange}
      />

      {activeDepartmentData && (
        <div className="department-section mb-8 p-4 md:p-6">
          <div className="department-header mb-6">
            <div className="flex flex-col md:flex-row md:items-center gap-4 mb-4">
              <OrganizationHierarchyCard
                member={activeDepartmentData.head}
                type="department-head"
                onClick={onMemberClick}
              />

              {activeDepartmentData.secretary && (
                <OrganizationHierarchyCard
                  member={activeDepartmentData.secretary}
                  type="default"
                  onClick={onMemberClick}
                />
              )}
            </div>

            {activeDepartmentData.staff &&
              activeDepartmentData.staff.length > 0 && (
                <div className="staff-grid grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3 mt-4">
                  <h4 className="text-sm text-gray-600 mb-2 font-medium col-span-full">
                    Staf {activeDepartmentData.name}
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

          {activeDepartmentData.divisions &&
            activeDepartmentData.divisions.length > 0 && (
              <>
                <div className="divider h-px bg-gray-200 my-6"></div>

                <DivisionNavigation
                  divisions={activeDepartmentData.divisions}
                  activeDivision={activeDivision}
                  onDivisionChange={handleDivisionChange}
                />

                {activeDivisionData && (
                  <div className="division-section">
                    <div className="flex flex-col gap-4">
                      <OrganizationHierarchyCard
                        member={activeDivisionData.head}
                        type="division-head"
                        onClick={onMemberClick}
                      />

                      {activeDivisionData.staff &&
                        activeDivisionData.staff.length > 0 && (
                          <div className="staff-grid grid grid-cols-1 md:grid-cols-2 gap-3 mt-2">
                            <h4 className="text-sm text-gray-600 mb-2 font-medium col-span-full">
                              Staf {activeDivisionData.name}:
                            </h4>
                            {activeDivisionData.staff.map(
                              (staffMember, idx) => (
                                <OrganizationHierarchyCard
                                  key={idx}
                                  member={staffMember}
                                  type="staff"
                                  onClick={onMemberClick}
                                />
                              )
                            )}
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
});

OrganizationStructure.displayName = "OrganizationStructure";

export default OrganizationStructure;

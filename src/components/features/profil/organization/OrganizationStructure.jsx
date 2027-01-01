import React, { useState, useEffect, memo } from "react";
import Image from "next/image";
import OrganizationHierarchyCard from "./OrganizationHierarchyCard ";
import DepartmentNavigation from "./DepartmentNavigation";
import DivisionNavigation from "./DivisionNavigation";

const DEFAULT_ADVISOR = {
  name: "Refita Ika Indrayati, S.Ds., M.Ds.",
  position: "Pembina KMK ITERA",
  prodi: "Dosen Program Studi Desain Komunikasi Visual (DKV)",
  photo: "/pembina/refita.webp",
};

const AdvisorCard = ({ advisor }) => {
  if (!advisor) return null;

  return (
    <div className="bg-white rounded-xl shadow-lg overflow-hidden transform transition-all hover:shadow-xl hover:scale-101 duration-200 border-1 border-primary w-72 md:w-80 mx-auto lg:mx-0">
      <div className="p-4 flex items-center">
        <div className="relative w-16 h-16 md:w-20 md:h-20 rounded-full overflow-hidden border-2 border-primary flex-shrink-0 mr-4">
          <Image
            src={advisor.photo || "/default-avatar.jpg"}
            alt={advisor.name}
            fill
            loading="lazy"
            style={{ objectFit: "cover" }}
          />
        </div>
        <div className="flex-1 min-w-0 text-left">
          <h3 className="font-bold text-primary text-sm md:text-base">
            {advisor.name}
          </h3>
          <p className="text-gray-600 text-xs md:text-sm">
            {advisor.position || "Pembina"}
          </p>
          {advisor.prodi && (
            <p className="text-gray-500 text-xs">{advisor.prodi}</p>
          )}
        </div>
      </div>
    </div>
  );
};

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
        {/* Pembina di sisi kiri dengan garis koordinasi putus-putus, Ketua Umum tetap di poros tengah */}
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_auto_1fr] items-center mb-6">
          <div className="flex flex-col lg:flex-row items-center lg:justify-end">
            <AdvisorCard advisor={boardData.advisor || DEFAULT_ADVISOR} />

            {/* Garis koordinasi horizontal (desktop) */}
            <div
              aria-hidden="true"
              className="hidden lg:flex items-center mx-1"
            >
              <span className="w-2.5 h-2.5 rounded-full bg-primary" />
              <span className="w-10 xl:w-14 border-t-2 border-dashed border-primary" />
              <span className="w-2.5 h-2.5 rounded-full bg-primary" />
            </div>

            {/* Garis koordinasi vertikal (mobile/tablet) */}
            <div
              aria-hidden="true"
              className="lg:hidden h-6 w-0 border-l-2 border-dashed border-primary my-2"
            />
          </div>

          <div>
            <OrganizationHierarchyCard
              member={boardData.chairman}
              type="chairman"
              onClick={onMemberClick}
            />
          </div>

          {/* Penyeimbang kanan agar Ketua Umum tetap persis di tengah */}
          <div className="hidden lg:block" aria-hidden="true" />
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

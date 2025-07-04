import React, { useState, useCallback, memo, lazy, Suspense } from "react";
import PeriodToggle from "../../../components/profil/PeriodToggle";
import MemberDetailModal from "../organization/MemberDetailModal";
import {
  availablePeriods,
  boardMembers20252026,
} from "../../../lib/boardMembers20252026";
import { boardMembers20242025 } from "../../../lib/boardMembers20242025";
import { boardMembers20222023 } from "../../../lib/boardMembers20222023";
import { boardMembers20232024 } from "../../../lib/boardMembers20232024";
import { boardMembers20202021 } from "../../../lib/boardMembers20202021";
import { boardMembers20192020 } from "../../../lib/boardMembers20192020";

const OrganizationStructure = lazy(() => import("./OrganizationStructure"));

const OrganizationsSection = memo(() => {
  const [activePeriod, setActivePeriod] = useState("2025-2026");
  const [selectedMember, setSelectedMember] = useState(null);

  const handlePeriodChange = useCallback((period) => {
    setActivePeriod(period);
  }, []);

  const handleMemberClick = useCallback((member) => {
    setSelectedMember(member);
  }, []);

  const handleCloseModal = useCallback(() => {
    setSelectedMember(null);
  }, []);

  const getCurrentBoardData = useCallback(() => {
    switch (activePeriod) {
      case "2025-2026":
        return boardMembers20252026;
      case "2024-2025":
        return boardMembers20242025;
      case "2023-2024":
        return boardMembers20232024;
      case "2022-2023":
        return boardMembers20222023;
      case "2020-2021":
        return boardMembers20202021;
      case "2019-2020":
        return boardMembers20192020;
      default:
        return boardMembers20252026;
    }
  }, [activePeriod]);

  return (
    <section className="mb-12 md:mb-16" id="struktur-organisasi">
      <PeriodToggle
        activePeriod={activePeriod}
        handlePeriodChange={handlePeriodChange}
        periods={availablePeriods}
      />

      {selectedMember && (
        <MemberDetailModal member={selectedMember} onClose={handleCloseModal} />
      )}

      <div className="bg-white rounded-xl shadow-lg p-4 md:p-8 max-w-6xl mx-auto">
        <Suspense
          fallback={
            <div className="text-center py-12">
              <div
                className="inline-block h-8 w-8 animate-spin rounded-full border-4 border-solid border-primary border-r-transparent align-[-0.125em] motion-reduce:animate-[spin_1.5s_linear_infinite]"
                role="status"
              >
                <span className="!absolute !-m-px !h-px !w-px !overflow-hidden !whitespace-nowrap !border-0 !p-0 ![clip:rect(0,0,0,0)]">
                  Loading...
                </span>
              </div>
              <p className="mt-4 text-gray-600">
                Memuat struktur organisasi...
              </p>
            </div>
          }
        >
          <OrganizationStructure
            boardData={getCurrentBoardData()}
            onMemberClick={handleMemberClick}
          />
        </Suspense>
      </div>
    </section>
  );
});

OrganizationsSection.displayName = "OrganizationsSection";

export default OrganizationsSection;

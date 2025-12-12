// Board members data barrel export
export { boardMembers20192020 } from "./boardMembers20192020";
export { boardMembers20202021 } from "./boardMembers20202021";
export { boardMembers20222023 } from "./boardMembers20222023";
export { boardMembers20232024 } from "./boardMembers20232024";
export { boardMembers20242025 } from "./boardMembers20242025";
export { boardMembers20252026, availablePeriods } from "./boardMembers20252026";

// Helper function to get board members by period
export const getBoardMembersByPeriod = (period) => {
  const periodMap = {
    "2019-2020": "boardMembers20192020",
    "2020-2021": "boardMembers20202021",
    "2022-2023": "boardMembers20222023",
    "2023-2024": "boardMembers20232024",
    "2024-2025": "boardMembers20242025",
    "2025-2026": "boardMembers20252026",
  };

  return periodMap[period] || null;
};

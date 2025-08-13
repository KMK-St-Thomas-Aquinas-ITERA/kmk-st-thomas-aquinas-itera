/**
 * Utility functions for date parsing and formatting
 */

/**
 * Parse Indonesian date string to Date object
 * Supports formats like "12 Oktober 2023", "12 Okt 2023", etc.
 * @param {string} dateString - The date string to parse
 * @returns {Date} - Parsed date object
 */
export const parseIndonesianDate = (dateString) => {
  if (!dateString) return new Date(0);

  const monthMap = {
    // Short forms
    Jan: 0,
    Feb: 1,
    Mar: 2,
    Apr: 3,
    Mei: 4,
    Jun: 5,
    Jul: 6,
    Agu: 7,
    Sep: 8,
    Okt: 9,
    Nov: 10,
    Des: 11,
    // Long forms
    Januari: 0,
    Februari: 1,
    Maret: 2,
    April: 3,
    May: 4,
    Juni: 5,
    Juli: 6,
    Agustus: 7,
    September: 8,
    Oktober: 9,
    November: 10,
    Desember: 11,
  };

  // Handle format "12 Oktober 2023" atau "12 Okt 2023"
  const parts = dateString.trim().split(" ");
  if (parts.length !== 3) return new Date(0);

  const day = parseInt(parts[0], 10);
  const monthName = parts[1];
  const year = parseInt(parts[2], 10);

  const month = monthMap[monthName];
  if (month === undefined) return new Date(0);

  return new Date(year, month, day);
};

/**
 * Compare two Indonesian date strings
 * @param {string} dateA
 * @param {string} dateB
 * @param {string} direction - 'ascending' or 'descending'
 * @returns {number} - Comparison result
 */
export const compareIndonesianDates = (
  dateA,
  dateB,
  direction = "descending"
) => {
  const parsedA = parseIndonesianDate(dateA);
  const parsedB = parseIndonesianDate(dateB);

  // If parsing failed, put invalid dates at the end
  if (parsedA.getTime() === 0 && parsedB.getTime() !== 0) return 1;
  if (parsedB.getTime() === 0 && parsedA.getTime() !== 0) return -1;
  if (parsedA.getTime() === 0 && parsedB.getTime() === 0) return 0;

  const diff = parsedA.getTime() - parsedB.getTime();
  return direction === "ascending" ? diff : -diff;
};

/**
 * Sort array of events by date field
 * @param {Array} events - Array of event objects
 * @param {string} direction - 'ascending' or 'descending'
 * @returns {Array} - Sorted events array
 */
export const sortEventsByDate = (events, direction = "descending") => {
  return [...events].sort((a, b) => {
    return compareIndonesianDates(a.date, b.date, direction);
  });
};

// Test function for development
export const testDateParsing = () => {
  const testDates = [
    "12 Oktober 2023",
    "1 Januari 2024",
    "25 Des 2023",
    "15 Februari 2024",
    "30 Nov 2023",
  ];

  console.log("Testing date parsing:");
  testDates.forEach((dateStr) => {
    const parsed = parseIndonesianDate(dateStr);
    console.log(`${dateStr} -> ${parsed.toISOString()}`);
  });

  console.log("\nTesting sorting (descending):");
  const sorted = testDates
    .map((date) => ({ date, parsed: parseIndonesianDate(date) }))
    .sort((a, b) => compareIndonesianDates(a.date, b.date, "descending"));
  sorted.forEach((item) => {
    console.log(`${item.date} (${item.parsed.toLocaleDateString()})`);
  });
};

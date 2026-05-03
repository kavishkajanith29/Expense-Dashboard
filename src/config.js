// ─────────────────────────────────────────────────────────────────────────────
// CONFIGURATION — Edit this file to connect your Google Spreadsheet
// ─────────────────────────────────────────────────────────────────────────────

// Paste your Google Sheet ID here (the long string in the URL between /d/ and /edit)
// Example URL: https://docs.google.com/spreadsheets/d/1BxiMVs0XRA5nFMdKvBdBZjgmUUqptlbs74OgVE2upms/edit
// Example ID:                                       1BxiMVs0XRA5nFMdKvBdBZjgmUUqptlbs74OgVE2upms

export const SHEET_ID = "1CrySRwe1QosLOit0bRBRmV0SylNdPwf-W8dE3vE90WI";

// Sheet tab names that match the month format in your spreadsheet
// Format: "YY MonthName" e.g. "26 April"
// The app will auto-detect sheet names if they follow this pattern.
// Override manually below if needed:
export const SHEET_TABS = [
  "25 August",
  "25 September",
  "25 October",
  "25 November",
  "25 December",
  "26 January",
  "26 February",
  "26 March",
  "26 April",
  "26 May",
];

// Column layout in your spreadsheet (0-indexed)
// Based on the screenshot structure — adjust if your sheet differs
export const LAYOUT = {
  // People's Bank: cols A-D (0-3)
  peoplesBank: { dateCol: 0, descCol: 1, amtCol: 2, noteCol: 3 },
  // Sampath Bank: cols F-I (5-8)
  sampathBank: { dateCol: 5, descCol: 6, amtCol: 7, noteCol: 8 },
  // Credit Card: cols K-N (10-13)
  creditCard: { dateCol: 10, descCol: 11, amtCol: 12, noteCol: 13 },
  // Pocket Money: cols Q-T (16-19)
  pocketMoney: { dateCol: 16, descCol: 17, amtCol: 18, noteCol: 19 },

  // Summary rows (1-indexed as in spreadsheet)
  summaryRow: {
    bankBalance: 2,       // Row 2: Bank Balance
    totalAmount: 3,       // Row 3: Total Amount
    totalWithdrawal: 4,   // Row 4: Total Withdrawal & Expense / Monthly Spending
    creditTotalDue: 2,    // Credit card: Total Due row
    creditAvailable: 4,   // Credit card: Credit Available row
    pocketBalance: 2,     // Pocket: Balance row
    pocketExpense: 3,     // Pocket: Total Expense row
    pocketTotal: 4,       // Pocket: Total Balance
  },
};

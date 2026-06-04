import { SHEET_ID } from '../config.js';

/**
 * Fetches raw data from a Google Sheet tab using the gviz/tq JSON endpoint.
 * The sheet must be publicly viewable (Share → Anyone with the link → Viewer).
 */
export async function fetchSheetData(sheetName) {
  const encodedName = encodeURIComponent(sheetName);
  const url = `https://docs.google.com/spreadsheets/d/${SHEET_ID}/gviz/tq?tqx=out:json&sheet=${encodedName}`;

  const response = await fetch(url);
  if (!response.ok) throw new Error(`Failed to fetch sheet: ${sheetName}`);

  const text = await response.text();
  // Strip the Google callback wrapper: /*O_o*/\ngoogle.visualization.Query.setResponse({...});
  const jsonStr = text.match(/google\.visualization\.Query\.setResponse\(([\s\S]*)\)/)?.[1];
  if (!jsonStr) throw new Error('Invalid response from Google Sheets');

  const json = JSON.parse(jsonStr);
  return json.table;
}

/**
 * Converts a gviz table into a 2D array of raw values (strings/numbers/null).
 */
export function tableToGrid(table) {
  if (!table?.rows) return [];
  return table.rows.map(row =>
    (row.c || []).map(cell => {
      if (!cell || cell.v === null || cell.v === undefined) return null;
      return cell.f ?? cell.v; // prefer formatted value
    })
  );
}

/**
 * Parse a currency string like "(1,200.00)" or "1,200.00" to a number.
 * Parentheses = negative.
 */
export function parseCurrency(val) {
  if (val === null || val === undefined || val === '') return 0;
  const str = String(val).trim();
  const negative = str.startsWith('(') && str.endsWith(')');
  const cleaned = str.replace(/[(),$\s]/g, '');
  const num = parseFloat(cleaned);
  return isNaN(num) ? 0 : (negative ? -num : num);
}

/**
 * Extract transactions from a section of the grid.
 * dataStartRow: 0-based index of first transaction row (row 7 in sheet = index 6).
 */
export function extractTransactions(grid, dateCol, descCol, amtCol, noteCol, dataStartRow = 6) {
  const transactions = [];
  for (let r = dataStartRow; r < grid.length; r++) {
    const row = grid[r] || [];
    const date = row[dateCol];
    const desc = row[descCol];
    const amt = parseCurrency(row[amtCol]);
    const note = row[noteCol] || '';
    if (!desc && !amt) continue;
    transactions.push({ date: date || '', description: desc || '', amount: amt, note });
  }
  return transactions;
}

/**
 * Get a single cell value from the grid (0-based row/col).
 */
export function getCell(grid, row, col) {
  return grid?.[row]?.[col] ?? null;
}

/**
 * Full parse of one month's sheet into structured finance data.
 */
export function parseMonthData(table) {
  const grid = tableToGrid(table);

  // ── People's Bank (cols 0-3) ──
  const pbBalance = parseCurrency(getCell(grid, 1, 2));       // B2
  const pbTotal = parseCurrency(getCell(grid, 2, 2));         // C2 (Total Amount)
  const pbMonthlySpending = parseCurrency(getCell(grid, 2, 4)); // E2
  const pbWithdrawal = parseCurrency(getCell(grid, 3, 2));    // C4
  const pbExpense = parseCurrency(getCell(grid, 3, 2));       // E4
  const pbTx = extractTransactions(grid, 0, 1, 2, 3, 6);

  // ── Sampath Bank (cols 5-8) ──
  const sbBalance = parseCurrency(getCell(grid, 1, 7));
  const sbTotal = parseCurrency(getCell(grid, 2, 7));
  const sbMonthlySpending = parseCurrency(getCell(grid, 2, 9));
  const sbWithdrawal = parseCurrency(getCell(grid, 3, 7));
  const sbExpense = parseCurrency(getCell(grid, 3, 7));
  const sbTx = extractTransactions(grid, 5, 6, 7, 8, 6);

  // ── Credit Card (cols 10-13) ──
  const ccTotalDue = parseCurrency(getCell(grid, 2, 12));
  const ccCreditAvail = parseCurrency(getCell(grid, 3, 12));
  const ccMonthlySpending = parseCurrency(getCell(grid, 2, 14));
  const ccTxRaw = extractTransactions(grid, 10, 11, 12, 13, 6);
  const ccTx = ccTxRaw.map(tx => ({
  ...tx,
  amount: -tx.amount // 🔁 invert value
  }));

  // ── Pocket Money (cols 16-19) ──
  const pmBalance = parseCurrency(getCell(grid, 1, 18));
  const pmTotalExpense = parseCurrency(getCell(grid, 2, 18));
  const pmTotalBalance = parseCurrency(getCell(grid, 3, 18));
  const pmTx = extractTransactions(grid, 16, 17, 18, 19, 6);

  return {
    peoplesBank: {
      balance: pbBalance,
      totalAmount: pbTotal,
      monthlySpending: pbMonthlySpending || pbExpense,
      totalWithdrawal: pbWithdrawal,
      transactions: pbTx,
    },
    sampathBank: {
      balance: sbBalance,
      totalAmount: sbTotal,
      monthlySpending: sbMonthlySpending || sbExpense,
      totalWithdrawal: sbWithdrawal,
      transactions: sbTx,
    },
    creditCard: {
      totalDue: ccTotalDue,
      creditAvailable: ccCreditAvail,
      monthlySpending: ccMonthlySpending,
      transactions: ccTx,
    },
    pocketMoney: {
      balance: pmBalance,
      totalExpense: pmTotalExpense,
      totalBalance: pmTotalBalance,
      transactions: pmTx,
    },
  };
}

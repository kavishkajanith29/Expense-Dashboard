/**
 * Format a number as Sri Lankan Rupees (LKR)
 */
export function formatLKR(value, showSign = false) {
  if (value === null || value === undefined || isNaN(value)) return '—';
  const abs = Math.abs(value);
  const formatted = new Intl.NumberFormat('en-LK', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(abs);
  const sign = value < 0 ? '-' : (showSign && value > 0 ? '+' : '');
  return `${sign}Rs ${formatted}`;
}

/**
 * Format month tab name: "26 April" → "April 2026"
 */
export function formatMonthLabel(tabName) {
  if (!tabName) return '';
  const parts = tabName.trim().split(' ');
  if (parts.length < 2) return tabName;
  const [yy, month] = parts;
  return `${month} 20${yy}`;
}

/**
 * Short month label: "26 April" → "Apr '26"
 */
export function shortMonthLabel(tabName) {
  if (!tabName) return '';
  const parts = tabName.trim().split(' ');
  if (parts.length < 2) return tabName;
  const [yy, month] = parts;
  return `${month.slice(0, 3)} '${yy}`;
}

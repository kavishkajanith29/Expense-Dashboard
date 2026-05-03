import { formatMonthLabel } from '../../utils/format.js';
import { SHEET_TABS } from '../../config.js';
import { Calendar, ChevronDown } from 'lucide-react';

export default function MonthSelector({ selected, onChange }) {
  return (
    <div className="relative inline-flex items-center">
      <Calendar size={16} className="absolute left-3 text-gray-400 pointer-events-none" />
      <select
        value={selected}
        onChange={e => onChange(e.target.value)}
        className="appearance-none bg-white dark:bg-ink-800 border border-gray-200 dark:border-gray-600 rounded-xl pl-9 pr-8 py-2.5 text-sm font-medium text-ink-900 dark:text-white shadow-sm focus:outline-none focus:ring-2 focus:ring-emerald-500 cursor-pointer"
      >
        {[...SHEET_TABS].reverse().map(tab => (
          <option key={tab} value={tab}>{formatMonthLabel(tab)}</option>
        ))}
      </select>
      <ChevronDown size={14} className="absolute right-3 text-gray-400 pointer-events-none" />
    </div>
  );
}

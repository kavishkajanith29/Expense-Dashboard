import { useState } from 'react';
import { formatLKR } from '../../utils/format.js';
import { ChevronDown, ChevronUp } from 'lucide-react';

export default function TransactionTable({ title, transactions = [], accentColor = 'emerald' }) {
  const [expanded, setExpanded] = useState(false);
  const [filter, setFilter] = useState('all');

  const colorMap = {
    emerald: 'bg-emerald-50 text-emerald-800 border-emerald-200 dark:bg-emerald-900/20 dark:text-emerald-300',
    blue: 'bg-blue-50 text-blue-800 border-blue-200 dark:bg-blue-900/20 dark:text-blue-300',
    amber: 'bg-amber-50 text-amber-800 border-amber-200 dark:bg-amber-900/20 dark:text-amber-300',
    violet: 'bg-violet-50 text-violet-800 border-violet-200 dark:bg-violet-900/20 dark:text-violet-300',
  };

  const filtered = transactions.filter(tx => {
    if (filter === 'income') return tx.amount > 0;
    if (filter === 'expense') return tx.amount < 0;
    return true;
  });

  const shown = expanded ? filtered : filtered.slice(0, 5);

  return (
    <div className="bg-white dark:bg-ink-800 rounded-2xl shadow-sm overflow-hidden">
      <div className={`px-5 py-4 flex items-center justify-between border-b border-gray-100 dark:border-gray-700`}>
        <h3 className="font-display text-base text-ink-900 dark:text-white">{title}</h3>
        <div className="flex gap-1">
          {['all', 'income', 'expense'].map(f => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`text-xs px-2 py-1 rounded-lg transition-colors capitalize ${
                filter === f
                  ? 'bg-ink-900 text-white dark:bg-white dark:text-ink-900'
                  : 'text-gray-400 hover:text-gray-600 dark:hover:text-gray-200'
              }`}
            >
              {f}
            </button>
          ))}
        </div>
      </div>

      <div className="divide-y divide-gray-50 dark:divide-gray-700/50">
        {shown.length === 0 ? (
          <p className="text-center text-sm text-gray-400 py-6">No transactions</p>
        ) : (
          shown.map((tx, i) => (
            <div key={i} className="flex items-center px-5 py-3 hover:bg-gray-50 dark:hover:bg-gray-700/30 transition-colors">
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-ink-800 dark:text-gray-200 truncate">{tx.description}</p>
                <p className="text-xs text-gray-400">{tx.date}{tx.note ? ` · ${tx.note}` : ''}</p>
              </div>
              <span className={`text-sm font-semibold ml-3 ${tx.amount >= 0 ? 'text-emerald-600' : 'text-rose-500'}`}>
                {formatLKR(tx.amount, true)}
              </span>
            </div>
          ))
        )}
      </div>

      {filtered.length > 5 && (
        <button
          onClick={() => setExpanded(!expanded)}
          className="w-full py-3 text-xs text-gray-400 hover:text-gray-600 dark:hover:text-gray-200 flex items-center justify-center gap-1 border-t border-gray-50 dark:border-gray-700"
        >
          {expanded ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
          {expanded ? 'Show less' : `Show ${filtered.length - 5} more`}
        </button>
      )}
    </div>
  );
}

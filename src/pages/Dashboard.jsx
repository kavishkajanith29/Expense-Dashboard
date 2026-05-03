import { useState } from 'react';
import { SHEET_ID } from '../config.js';
import { useSheetData } from '../hooks/useSheetData.js';
import MonthSelector from '../components/ui/MonthSelector.jsx';
import SummaryCards from '../components/ui/SummaryCards.jsx';
import LoadingState from '../components/ui/LoadingState.jsx';
import SetupBanner from '../components/ui/SetupBanner.jsx';
import SpendingBarChart from '../components/charts/SpendingBarChart.jsx';
import PocketPieChart from '../components/charts/PocketPieChart.jsx';
import CreditGauge from '../components/charts/CreditGauge.jsx';
import IncomeExpenseChart from '../components/charts/IncomeExpenseChart.jsx';
import TransactionTable from '../components/tables/TransactionTable.jsx';
import { formatMonthLabel } from '../utils/format.js';
import { RefreshCw, Moon, Sun, BarChart2 } from 'lucide-react';


// ✅ Get current month in SAME format as Google Sheet: "26 May"
function getCurrentMonth() {
  const now = new Date();
  const yearShort = now.getFullYear().toString().slice(-2);
  const monthName = now.toLocaleString('default', { month: 'long' });
  return `${yearShort} ${monthName}`;
}

export default function Dashboard({ darkMode, setDarkMode }) {

  // ✅ default = current month (no SHEET_TABS anymore)
  const [selectedMonth, setSelectedMonth] = useState(getCurrentMonth());

  const [activeTab, setActiveTab] = useState('overview');

  const notConfigured = SHEET_ID === 'YOUR_GOOGLE_SHEET_ID_HERE';

  const { data, loading, error, reload } = useSheetData(
    !notConfigured ? selectedMonth : null
  );

  return (
    <div className="min-h-screen bg-cream-100 dark:bg-ink-900 transition-colors duration-300">

      {/* Header */}
      <header className="bg-white dark:bg-ink-800 border-b border-gray-100 dark:border-gray-700/50 sticky top-0 z-30 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">

          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-ink-900 dark:bg-white rounded-lg flex items-center justify-center">
              <BarChart2 size={16} className="text-white dark:text-ink-900" />
            </div>
            <div>
              <h1 className="font-display text-lg text-ink-900 dark:text-white leading-none">
                Finance
              </h1>
              <p className="text-xs text-gray-400 leading-none">
                Personal Dashboard
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">

            {/* ✅ Calendar Month Selector */}
            <MonthSelector
              selected={selectedMonth}
              onChange={setSelectedMonth}
            />

            {/* Refresh */}
            <button
              onClick={reload}
              disabled={loading || notConfigured}
              className="p-2 rounded-xl text-gray-400 hover:text-gray-600 dark:hover:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors disabled:opacity-40"
            >
              <RefreshCw size={15} className={loading ? 'animate-spin' : ''} />
            </button>

            {/* Dark mode */}
            <button
              onClick={() => setDarkMode(!darkMode)}
              className="p-2 rounded-xl text-gray-400 hover:text-gray-600 dark:hover:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
            >
              {darkMode ? <Sun size={15} /> : <Moon size={15} />}
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 py-6 space-y-6">

        {/* Month headline */}
        <div>
          <h2 className="font-display text-3xl text-ink-900 dark:text-white">
            {formatMonthLabel(selectedMonth)}
          </h2>
          <p className="text-sm text-gray-400 mt-0.5">
            Financial overview
          </p>
        </div>

        {/* Setup warning */}
        {notConfigured && <SetupBanner />}

        {/* Error */}
        {error && !notConfigured && (
          <div className="bg-rose-50 dark:bg-rose-900/20 border border-rose-200 dark:border-rose-800 rounded-2xl p-4 text-sm text-rose-700 dark:text-rose-300">
            ⚠️ {error} — Check your Sheet ID and make sure the sheet is publicly viewable.
          </div>
        )}

        {/* Tabs */}
        <div className="flex gap-1 bg-white dark:bg-ink-800 p-1 rounded-xl w-fit shadow-sm">
          {['overview', 'transactions'].map(tab => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-4 py-2 rounded-lg text-sm font-medium capitalize transition-all ${
                activeTab === tab
                  ? 'bg-ink-900 text-white dark:bg-white dark:text-ink-900 shadow-sm'
                  : 'text-gray-500 hover:text-gray-700 dark:hover:text-gray-300'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* Loading */}
        {loading && <LoadingState />}

        {/* Overview */}
        {!loading && data && activeTab === 'overview' && (
          <>
            <SummaryCards data={data} />

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <IncomeExpenseChart data={data} />
              <PocketPieChart data={data} />
            </div>
          </>
        )}

        {/* Transactions */}
        {!loading && data && activeTab === 'transactions' && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <TransactionTable
              title="People's Bank"
              transactions={data.peoplesBank?.transactions}
              accentColor="emerald"
            />
            <TransactionTable
              title="Sampath Bank"
              transactions={data.sampathBank?.transactions}
              accentColor="blue"
            />
            <TransactionTable
              title="Credit Card"
              transactions={data.creditCard?.transactions}
              accentColor="amber"
            />
            <TransactionTable
              title="Pocket Money"
              transactions={data.pocketMoney?.transactions}
              accentColor="violet"
            />
          </div>
        )}

        {/* Empty state */}
        {!loading && !data && !error && !notConfigured && (
          <div className="text-center py-16 text-gray-400">
            <p className="text-4xl mb-3">📊</p>
            <p className="font-medium">No data for this month</p>
            <p className="text-sm">Try selecting a different month</p>
          </div>
        )}

      </main>
    </div>
  );
}
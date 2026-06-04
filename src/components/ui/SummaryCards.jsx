import { formatLKR } from '../../utils/format.js';
import { Landmark, CreditCard, Wallet, TrendingDown } from 'lucide-react';

function StatCard({ label, value, sub, icon: Icon, accent, trend }) {
  const accentMap = {
    green: 'border-emerald-600 text-emerald-700 dark:text-emerald-400',
    amber: 'border-amber-500 text-amber-700 dark:text-amber-400',
    red: 'border-rose-500 text-rose-700 dark:text-rose-400',
    blue: 'border-blue-500 text-blue-700 dark:text-blue-400',
  };
  const borderColor = accentMap[accent] || accentMap.blue;
  const isNeg = value < 0;

  return (
    <div className={`relative bg-white dark:bg-ink-800 rounded-2xl p-5 border-l-4 ${borderColor.split(' ')[0]} shadow-sm hover:shadow-md transition-shadow duration-200 overflow-hidden`}>
      <div className="absolute top-4 right-4 opacity-10">
        <Icon size={48} />
      </div>
      <p className="text-xs font-medium uppercase tracking-widest text-gray-400 dark:text-gray-500 mb-1">{label}</p>
      <p className={`font-display text-2xl font-bold leading-tight ${isNeg ? 'text-rose-600' : 'text-ink-900 dark:text-white'}`}>
        {formatLKR(value)}
      </p>
      {sub && <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">{sub}</p>}
    </div>
  );
}

export default function SummaryCards({ data }) {
  if (!data) return null;

  const { peoplesBank, sampathBank, creditCard, pocketMoney } = data;
  const totalBank = (peoplesBank?.totalAmount || 0) + (sampathBank?.totalAmount || 0);
  const totalMonthlySpending = (peoplesBank?.monthlySpending || 0) + (sampathBank?.monthlySpending || 0);

  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
      <StatCard
        label="People's Bank"
        value={peoplesBank?.totalAmount}
        sub={`Spending: ${formatLKR(Math.abs(peoplesBank?.monthlySpending || 0))}`}
        icon={Landmark}
        accent="green"
      />
      <StatCard
        label="Sampath Bank"
        value={sampathBank?.totalAmount}
         sub={`Spending: ${formatLKR(Math.abs(sampathBank?.monthlySpending || 0))}`}
        icon={Landmark}
        accent="blue"
      />
      <StatCard
        label="Credit Available"
        value={creditCard?.creditAvailable}
        sub={`Due: ${formatLKR(creditCard?.totalDue)}`}
        icon={CreditCard}
        accent={creditCard?.creditAvailable < 10000 ? 'red' : 'amber'}
      />
      <StatCard
        label="Pocket Balance"
        value={pocketMoney?.totalBalance}
        sub={`Expenses: ${formatLKR(Math.abs(pocketMoney?.totalExpense || 0))}`}
        icon={Wallet}
        accent={pocketMoney?.totalBalance < 0 ? 'red' : 'green'}
      />
    </div>
  );
}

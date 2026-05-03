import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, ReferenceLine } from 'recharts';
import { formatLKR } from '../../utils/format.js';

const CustomTooltip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null;
  return (
    <div className="bg-white dark:bg-ink-700 rounded-xl shadow-lg p-3 border border-gray-100 dark:border-gray-600 text-sm">
      <p className="font-semibold text-gray-700 dark:text-gray-200 mb-1">{label}</p>
      {payload.map(p => (
        <p key={p.name} style={{ color: p.color }} className="text-xs">
          {p.name}: {formatLKR(Math.abs(p.value))}
        </p>
      ))}
    </div>
  );
};

function summarize(transactions) {
  let income = 0, expense = 0;
  transactions.forEach(tx => {
    if (tx.amount > 0) income += tx.amount;
    else expense += Math.abs(tx.amount);
  });
  return { income, expense };
}

export default function IncomeExpenseChart({ data }) {
  if (!data) return null;

  const pb = summarize(data.peoplesBank?.transactions || []);
  const sb = summarize(data.sampathBank?.transactions || []);
  const pm = summarize(data.pocketMoney?.transactions || []);

  const chartData = [
    { name: "People's Bank", Income: pb.income, Expense: pb.expense },
    { name: 'Sampath Bank', Income: sb.income, Expense: sb.expense },
    { name: 'Pocket Money', Income: pm.income, Expense: pm.expense },
  ];

  return (
    <div className="bg-white dark:bg-ink-800 rounded-2xl p-5 shadow-sm">
      <h3 className="font-display text-lg text-ink-900 dark:text-white mb-4">Income vs Expense</h3>
      <ResponsiveContainer width="100%" height={240}>
        <BarChart data={chartData} margin={{ top: 5, right: 10, left: 10, bottom: 5 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" vertical={false} />
          <XAxis dataKey="name" tick={{ fontSize: 11 }} axisLine={false} tickLine={false} />
          <YAxis tick={{ fontSize: 11 }} axisLine={false} tickLine={false} tickFormatter={v => `${(v/1000).toFixed(0)}k`} />
          <Tooltip content={<CustomTooltip />} />
          <Legend wrapperStyle={{ fontSize: 12 }} />
          <Bar dataKey="Income" fill="#4f9e6f" radius={[6, 6, 0, 0]} />
          <Bar dataKey="Expense" fill="#e07b54" radius={[6, 6, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}

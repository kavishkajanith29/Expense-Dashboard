import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer
} from 'recharts';
import { formatLKR } from '../../utils/format.js';

const CustomTooltip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null;
  return (
    <div className="bg-white dark:bg-ink-700 rounded-xl shadow-lg p-3 border border-gray-100 dark:border-gray-600 text-sm">
      <p className="font-semibold text-gray-700 dark:text-gray-200 mb-1">{label}</p>
      {payload.map(p => (
        <p key={p.name} style={{ color: p.color }} className="text-xs">
          {p.name}: {formatLKR(p.value)}
        </p>
      ))}
    </div>
  );
};

export default function SpendingBarChart({ data }) {
  if (!data) return null;

  const chartData = [
    {
      name: "People's Bank",
      Spending: Math.abs(data.peoplesBank?.monthlySpending || 0),
      Balance: data.peoplesBank?.totalAmount || 0,
    },
    {
      name: 'Sampath Bank',
      Spending: Math.abs(data.sampathBank?.monthlySpending || 0),
      Balance: data.sampathBank?.totalAmount || 0,
    },
    {
      name: 'Credit Card',
      Spending: Math.abs(data.creditCard?.totalDue || 0),
      Balance: data.creditCard?.creditAvailable || 0,
    },
  ];

  return (
    <div className="bg-white dark:bg-ink-800 rounded-2xl p-5 shadow-sm">
      <h3 className="font-display text-lg text-ink-900 dark:text-white mb-4">Monthly Spending by Account</h3>
      <ResponsiveContainer width="100%" height={240}>
        <BarChart data={chartData} margin={{ top: 5, right: 10, left: 10, bottom: 5 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" vertical={false} />
          <XAxis dataKey="name" tick={{ fontSize: 11 }} axisLine={false} tickLine={false} />
          <YAxis tick={{ fontSize: 11 }} axisLine={false} tickLine={false} tickFormatter={v => `${(v/1000).toFixed(0)}k`} />
          <Tooltip content={<CustomTooltip />} />
          <Legend wrapperStyle={{ fontSize: 12 }} />
          <Bar dataKey="Spending" fill="#e07b54" radius={[6, 6, 0, 0]} />
          <Bar dataKey="Balance" fill="#4f9e6f" radius={[6, 6, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}

import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import { formatLKR } from '../../utils/format.js';

const COLORS = ['#e07b54','#4f9e6f','#6b8cba','#c9a84c','#9b6b9e','#5bb8b4','#d4706e','#7b9e5f'];

const CustomTooltip = ({ active, payload }) => {
  if (!active || !payload?.length) return null;
  const d = payload[0];
  return (
    <div className="bg-white dark:bg-ink-700 rounded-xl shadow-lg p-3 border border-gray-100 dark:border-gray-600 text-sm">
      <p className="font-semibold text-gray-700 dark:text-gray-200">{d.name}</p>
      <p className="text-xs text-gray-500">{formatLKR(Math.abs(d.value))}</p>
    </div>
  );
};

export default function PocketPieChart({ data }) {
  if (!data?.pocketMoney?.transactions?.length) return null;

  // Group negative (expense) transactions
  const groups = {};
  data.pocketMoney.transactions.forEach(tx => {
    if (tx.amount >= 0) return; // skip income/refunds
    const key = tx.description || 'Other';
    groups[key] = (groups[key] || 0) + Math.abs(tx.amount);
  });

  // Sort and take top 8, rest as 'Other'
  const sorted = Object.entries(groups).sort((a, b) => b[1] - a[1]);
  const top = sorted.slice(0, 7);
  const rest = sorted.slice(7).reduce((s, [, v]) => s + v, 0);
  if (rest > 0) top.push(['Other', rest]);

  const chartData = top.map(([name, value]) => ({ name, value }));

  return (
    <div className="bg-white dark:bg-ink-800 rounded-2xl p-5 shadow-sm">
      <h3 className="font-display text-lg text-ink-900 dark:text-white mb-4">Pocket Money Breakdown</h3>
      <ResponsiveContainer width="100%" height={260}>
        <PieChart>
          <Pie
            data={chartData}
            cx="50%"
            cy="50%"
            innerRadius={55}
            outerRadius={90}
            paddingAngle={3}
            dataKey="value"
          >
            {chartData.map((_, i) => (
              <Cell key={i} fill={COLORS[i % COLORS.length]} />
            ))}
          </Pie>
          <Tooltip content={<CustomTooltip />} />
          <Legend iconType="circle" wrapperStyle={{ fontSize: 11 }} />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
}

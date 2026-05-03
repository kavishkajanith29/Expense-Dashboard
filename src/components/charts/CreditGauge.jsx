import { PieChart, Pie, Cell, ResponsiveContainer } from 'recharts';
import { formatLKR } from '../../utils/format.js';

export default function CreditGauge({ data }) {
  if (!data?.creditCard) return null;

  const { totalDue = 0, creditAvailable = 0 } = data.creditCard;

  // 🔁 Normalize values for UI (always positive for charts)
  const used = Math.abs(totalDue);
  const available = Math.abs(creditAvailable);

  const total = used + available;
  const usedPct = total > 0 ? Math.round((used / total) * 100) : 0;

  const chartData = [
    { name: 'Used', value: used },
    { name: 'Available', value: available },
  ];

  // 🎨 Dynamic color based on usage %
  const usedColor =
    usedPct > 80
      ? '#e05c5c'   // High usage (red)
      : usedPct > 50
      ? '#c9a84c'   // Medium (yellow)
      : '#4f9e6f';  // Safe (green)

  return (
    <div className="bg-white dark:bg-ink-800 rounded-2xl p-5 shadow-sm flex flex-col items-center">
      
      {/* Title */}
      <h3 className="font-display text-lg text-ink-900 dark:text-white mb-2 self-start">
        Credit Card Usage
      </h3>

      {/* Gauge Chart */}
      <div className="relative w-full" style={{ height: 200 }}>
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={chartData}
              cx="50%"
              cy="80%"
              startAngle={180}
              endAngle={0}
              innerRadius={65}
              outerRadius={90}
              paddingAngle={2}
              dataKey="value"
            >
              <Cell fill={usedColor} />
              <Cell fill="#e8e8e8" />
            </Pie>
          </PieChart>
        </ResponsiveContainer>

        {/* Center Label */}
        <div
          className="absolute inset-0 flex flex-col items-center justify-center"
          style={{ paddingTop: 60 }}
        >
          <span className="font-display text-3xl font-bold text-ink-900 dark:text-white">
            {usedPct}%
          </span>
          <span className="text-xs text-gray-400">utilized</span>
        </div>
      </div>

      {/* Summary */}
      <div className="grid grid-cols-2 gap-3 w-full mt-2">
        <div className="text-center">
          <p className="text-xs text-gray-400">Total Due</p>
          <p className="font-semibold text-rose-600 text-sm">
            {formatLKR(used)}
          </p>
        </div>

        <div className="text-center">
          <p className="text-xs text-gray-400">Available</p>
          <p className="font-semibold text-emerald-600 text-sm">
            {formatLKR(available)}
          </p>
        </div>
      </div>
    </div>
  );
}
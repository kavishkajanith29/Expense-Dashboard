import { useState } from 'react';
import { Calendar, ChevronLeft, ChevronRight } from 'lucide-react';

export default function MonthSelector({ selected, onChange }) {
  const [open, setOpen] = useState(false);

  const today = new Date();

  const parseSelected = () => {
    if (!selected) return new Date();

    const [yearShort, monthName] = selected.split(' ');
    const year = 2000 + parseInt(yearShort);

    return new Date(`${monthName} 1, ${year}`);
  };

  const currentDate = parseSelected();

  const formatValue = (date) => {
    const yearShort = date.getFullYear().toString().slice(-2);
    const monthName = date.toLocaleString('default', { month: 'long' });
    return `${yearShort} ${monthName}`;
  };

  const formatLabel = (date) => {
    const month = date.toLocaleString('default', { month: 'long' });
    const year = date.getFullYear();
    return `${month} ${year}`;
  };

  const changeMonth = (offset) => {
    const newDate = new Date(
      currentDate.getFullYear(),
      currentDate.getMonth() + offset,
      1
    );

    const limit = new Date(today.getFullYear(), today.getMonth(), 1);
    if (newDate > limit) return;

    onChange(formatValue(newDate));
  };

  const months = Array.from({ length: 12 }).map((_, i) =>
    new Date(2000, i, 1).toLocaleString('default', { month: 'long' })
  );

  const years = Array.from({ length: 30 }).map((_, i) => {
    const base = today.getFullYear();
    return base - 10 + i;
  });

  const isCurrentMonth =
    currentDate.getFullYear() === today.getFullYear() &&
    currentDate.getMonth() === today.getMonth();

  return (
    <div className="relative inline-flex items-center gap-3 bg-white dark:bg-ink-800 border border-gray-200 dark:border-gray-600 rounded-xl px-3 py-2 shadow-sm">

      <Calendar size={16} className="text-gray-400" />

      {/* PREVIOUS */}
      <button
        onClick={() => changeMonth(-1)}
        className="p-1 rounded hover:bg-gray-100 dark:hover:bg-gray-700"
      >
        <ChevronLeft size={18} />
      </button>

      {/* LABEL (OPEN MODAL) */}
      <button
        onClick={() => setOpen(true)}
        className="min-w-[120px] text-center text-sm font-medium text-ink-900 dark:text-white hover:opacity-80"
      >
        {formatLabel(currentDate)}
      </button>

      {/* NEXT */}
      <button
        onClick={() => changeMonth(1)}
        disabled={isCurrentMonth}
        className={`p-1 rounded ${
          isCurrentMonth
            ? 'opacity-40 cursor-not-allowed'
            : 'hover:bg-gray-100 dark:hover:bg-gray-700'
        }`}
      >
        <ChevronRight size={18} />
      </button>

      {/* MODAL - CENTERED WHEEL PICKER */}
      {open && (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">

          <div className="bg-white dark:bg-ink-800 rounded-xl shadow-2xl p-4 w-80 max-w-full">

            {/* WHEELS */}
            <div className="flex gap-3">

              {/* MONTH WHEEL */}
              <div className="flex-1 h-48 overflow-y-auto border rounded-lg dark:border-gray-600">
                {months.map((m, i) => {
                  const isSelected = i === currentDate.getMonth();

                  return (
                    <div
                      key={m}
                      onClick={() => {
                        const newDate = new Date(
                          currentDate.getFullYear(),
                          i,
                          1
                        );
                        onChange(formatValue(newDate));
                      }}
                      className={`p-2 text-center cursor-pointer ${
                        isSelected
                          ? 'bg-blue-500 text-white'
                          : 'hover:bg-gray-100 dark:hover:bg-gray-700'
                      }`}
                    >
                      {m}
                    </div>
                  );
                })}
              </div>

              {/* YEAR WHEEL */}
              <div className="flex-1 h-48 overflow-y-auto border rounded-lg dark:border-gray-600">
                {years.map((y) => {
                  const isSelected = y === currentDate.getFullYear();

                  return (
                    <div
                      key={y}
                      onClick={() => {
                        const newDate = new Date(
                          y,
                          currentDate.getMonth(),
                          1
                        );
                        onChange(formatValue(newDate));
                      }}
                      className={`p-2 text-center cursor-pointer ${
                        isSelected
                          ? 'bg-blue-500 text-white'
                          : 'hover:bg-gray-100 dark:hover:bg-gray-700'
                      }`}
                    >
                      {y}
                    </div>
                  );
                })}
              </div>

            </div>

            {/* CLOSE */}
            <button
              onClick={() => setOpen(false)}
              className="mt-3 w-full text-sm text-gray-500 hover:text-black dark:hover:text-white"
            >
              Done
            </button>

          </div>
        </div>
      )}
    </div>
  );
}
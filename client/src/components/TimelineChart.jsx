const TimelineChart = ({ items = [] }) => {
  const maxWeek = Math.max(...items.map((item) => item.endWeek || 1), 1);

  return (
    <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-soft">
      <h3 className="text-lg font-semibold text-slate-900">Timeline Preview</h3>
      <div className="mt-4 space-y-4">
        {items.map((item) => {
          const left = ((item.startWeek - 1) / maxWeek) * 100;
          const width = ((item.endWeek - item.startWeek + 1) / maxWeek) * 100;
          return (
            <div key={`${item.task}-${item.startWeek}`} className="space-y-2">
              <div className="flex items-center justify-between text-sm">
                <span className="font-medium text-slate-700">{item.task}</span>
                <span className="text-slate-500">
                  Week {item.startWeek} to {item.endWeek}
                </span>
              </div>
              <div className="h-3 rounded-full bg-slate-100">
                <div
                  className="h-3 rounded-full bg-gradient-to-r from-brand-500 to-brand-700"
                  style={{ marginLeft: `${left}%`, width: `${width}%` }}
                />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default TimelineChart;

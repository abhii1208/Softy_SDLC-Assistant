import { useEffect, useState } from "react";

const statusOptions = [
  { value: "not_started", label: "Not Started" },
  { value: "in_progress", label: "In Progress" },
  { value: "blocked", label: "Blocked" },
  { value: "completed", label: "Completed" }
];

const StageTrackerPanel = ({ stageKey, stageState, onSaveProgress, onAddError, saving }) => {
  const [status, setStatus] = useState(stageState?.status || "not_started");
  const [progress, setProgress] = useState(stageState?.progress ?? 0);
  const [notes, setNotes] = useState(stageState?.notes || "");
  const [errorTitle, setErrorTitle] = useState("");
  const [errorDetail, setErrorDetail] = useState("");
  const [severity, setSeverity] = useState("medium");

  useEffect(() => {
    setStatus(stageState?.status || "not_started");
    setProgress(stageState?.progress ?? 0);
    setNotes(stageState?.notes || "");
  }, [stageState]);

  return (
    <div className="space-y-6">
      <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-soft">
        <h3 className="text-lg font-semibold text-slate-900">Execution Tracker</h3>
        <p className="mt-2 text-sm text-slate-500">
          Update live delivery progress for this stage. Dashboard completion will reflect these values.
        </p>

        <div className="mt-5 grid gap-4 md:grid-cols-2">
          <label className="text-sm text-slate-600">
            Status
            <select
              value={status}
              onChange={(event) => setStatus(event.target.value)}
              className="mt-2 w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none focus:border-brand-500"
            >
              {statusOptions.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </label>

          <label className="text-sm text-slate-600">
            Progress: {progress}%
            <input
              type="range"
              min="0"
              max="100"
              step="5"
              value={progress}
              onChange={(event) => setProgress(Number(event.target.value))}
              className="mt-4 w-full accent-green-700"
            />
          </label>
        </div>

        <label className="mt-4 block text-sm text-slate-600">
          Stage notes
          <textarea
            value={notes}
            onChange={(event) => setNotes(event.target.value)}
            className="mt-2 min-h-[120px] w-full rounded-2xl border border-slate-200 bg-slate-50 p-4 outline-none focus:border-brand-500"
          />
        </label>

        <button
          type="button"
          onClick={() => onSaveProgress({ stage: stageKey, status, progress, notes })}
          disabled={saving}
          className="mt-4 rounded-full bg-brand-600 px-5 py-2.5 font-medium text-white"
        >
          Save Progress Update
        </button>
      </div>

      <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-soft">
        <h3 className="text-lg font-semibold text-slate-900">Error History</h3>
        <p className="mt-2 text-sm text-slate-500">
          Log blockers, defects, or delivery issues so Softy can track project history.
        </p>

        <div className="mt-5 space-y-3">
          {(stageState?.errorHistory || []).length === 0 ? (
            <p className="text-sm text-slate-500">No issues logged yet.</p>
          ) : (
            stageState.errorHistory.map((item, index) => (
              <div key={`${item.title}-${index}`} className="rounded-2xl bg-slate-50 p-4">
                <div className="flex items-center justify-between gap-3">
                  <p className="font-semibold text-slate-900">{item.title}</p>
                  <span className="rounded-full bg-rose-100 px-3 py-1 text-xs font-medium text-rose-700">
                    {item.severity}
                  </span>
                </div>
                <p className="mt-2 text-sm text-slate-600">{item.detail}</p>
              </div>
            ))
          )}
        </div>

        <div className="mt-5 space-y-3">
          <input
            value={errorTitle}
            onChange={(event) => setErrorTitle(event.target.value)}
            placeholder="Issue title"
            className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none focus:border-brand-500"
          />
          <textarea
            value={errorDetail}
            onChange={(event) => setErrorDetail(event.target.value)}
            placeholder="Describe the issue, root cause, or impact"
            className="min-h-[100px] w-full rounded-2xl border border-slate-200 bg-slate-50 p-4 outline-none focus:border-brand-500"
          />
          <select
            value={severity}
            onChange={(event) => setSeverity(event.target.value)}
            className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none focus:border-brand-500"
          >
            <option value="low">Low</option>
            <option value="medium">Medium</option>
            <option value="high">High</option>
            <option value="critical">Critical</option>
          </select>
          <button
            type="button"
            disabled={saving || !errorTitle.trim() || !errorDetail.trim()}
            onClick={() => {
              onAddError({
                stage: stageKey,
                title: errorTitle,
                detail: errorDetail,
                severity
              });
              setErrorTitle("");
              setErrorDetail("");
              setSeverity("medium");
            }}
            className="rounded-full border border-slate-200 px-5 py-2.5 text-sm font-medium text-slate-700 disabled:opacity-50"
          >
            Log Issue
          </button>
        </div>
      </div>
    </div>
  );
};

export default StageTrackerPanel;

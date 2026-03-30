import { useEffect, useState } from "react";

const StageEditor = ({ title, description, value, onSave, actions }) => {
  const [draft, setDraft] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    setDraft(JSON.stringify(value || {}, null, 2));
    setError("");
  }, [value]);

  const handleSave = () => {
    try {
      const parsed = JSON.parse(draft);
      setError("");
      onSave(parsed);
    } catch {
      setError("Please keep the editor content as valid JSON before saving.");
    }
  };

  return (
    <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-soft">
      <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
        <div>
          <h2 className="text-2xl font-semibold text-slate-900">{title}</h2>
          <p className="mt-2 max-w-2xl text-sm text-slate-500">{description}</p>
        </div>
        <div className="flex flex-wrap gap-3">{actions}</div>
      </div>
      <textarea
        value={draft}
        onChange={(event) => setDraft(event.target.value)}
        className="mt-6 min-h-[480px] w-full rounded-2xl border border-slate-200 bg-slate-50 p-4 text-sm text-slate-700 outline-none ring-0 transition focus:border-brand-500"
      />
      {error ? <p className="mt-3 text-sm text-red-600">{error}</p> : null}
      <div className="mt-4 flex justify-end">
        <button
          type="button"
          onClick={handleSave}
          className="rounded-full bg-brand-600 px-5 py-2.5 font-medium text-white transition hover:bg-brand-700"
        >
          Save Stage Output
        </button>
      </div>
    </div>
  );
};

export default StageEditor;

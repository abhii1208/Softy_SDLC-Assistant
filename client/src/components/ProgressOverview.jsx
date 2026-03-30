const stageOrder = [
  { key: "requirements", label: "Requirements" },
  { key: "planning", label: "Planning" },
  { key: "design", label: "Design" },
  { key: "development", label: "Development" },
  { key: "testing", label: "Testing" },
  { key: "deployment", label: "Deployment" }
];

const statusStyles = {
  completed: "bg-brand-100 text-brand-800",
  edited: "bg-emerald-100 text-emerald-800",
  idle: "bg-slate-100 text-slate-500",
  in_progress: "bg-amber-100 text-amber-800",
  not_started: "bg-slate-100 text-slate-500",
  blocked: "bg-rose-100 text-rose-800"
};

const ProgressOverview = ({ progress }) => {
  const {
    percentComplete,
    completedStages,
    totalStages,
    currentStageLabel,
    stageItems
  } = progress;

  return (
    <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-soft">
      <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="text-sm font-medium text-brand-700">Current Status</p>
          <h2 className="mt-2 text-2xl font-semibold text-slate-900">
            {percentComplete}% complete
          </h2>
          <p className="mt-2 text-sm text-slate-500">
            {completedStages} of {totalStages} SDLC stages ready. Current focus: {currentStageLabel}.
          </p>
        </div>
        <div className="min-w-[220px]">
          <div className="h-3 rounded-full bg-slate-100">
            <div
              className="h-3 rounded-full bg-gradient-to-r from-brand-500 via-brand-600 to-brand-700 transition-all"
              style={{ width: `${percentComplete}%` }}
            />
          </div>
        </div>
      </div>

      <div className="mt-6 grid gap-3 md:grid-cols-2 xl:grid-cols-3">
        {stageItems.map((stage) => (
          <div
            key={stage.key}
            className="rounded-2xl border border-slate-200 bg-slate-50 p-4"
          >
            <div className="flex items-center justify-between gap-3">
              <p className="font-medium text-slate-900">{stage.label}</p>
              <span
                className={`rounded-full px-3 py-1 text-xs font-semibold capitalize ${
                  statusStyles[stage.status] || statusStyles.idle
                }`}
              >
                {stage.status.replace("_", " ")}
              </span>
            </div>
            <p className="mt-3 text-sm text-slate-500">
              {stage.summary || "Waiting for input or generation."}
            </p>
            <div className="mt-4 h-2 rounded-full bg-white">
              <div
                className="h-2 rounded-full bg-gradient-to-r from-brand-500 to-brand-700"
                style={{ width: `${stage.progress || 0}%` }}
              />
            </div>
            <p className="mt-2 text-xs text-slate-500">{stage.progress || 0}% progress</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export const buildProjectProgress = (project) => {
  const stageItems = stageOrder.map((stage) => {
    const stageState = project?.stages?.[stage.key];
    const status = stageState?.status || "idle";
    const content = stageState?.content;
    const hasContent = content && typeof content === "object" && Object.keys(content).length > 0;
    const progress = typeof stageState?.progress === "number" ? stageState.progress : 0;

    let summary = "";
    if (stage.key === "requirements" && content?.summary) {
      summary = content.summary;
    }
    if (stage.key === "planning" && content?.timelineWeeks) {
      summary = `${content.timelineWeeks} week delivery roadmap generated.`;
    }
    if (stage.key === "design" && content?.architectureStyle) {
      summary = content.architectureStyle;
    }
    if (stage.key === "development" && content?.epics?.length) {
      summary = `${content.epics.length} implementation epics prepared.`;
    }
    if (stage.key === "testing" && content?.testCases?.length) {
      summary = `${content.testCases.length} core test cases available.`;
    }
    if (stage.key === "deployment" && content?.environments?.length) {
      summary = `${content.environments.join(", ")} environments planned.`;
    }

    return {
      key: stage.key,
      label: stage.label,
      status: hasContent ? status : "idle",
      hasContent: hasContent ? hasContent : false,
      progress,
      summary
    };
  });

  const completedStages = stageItems.filter((stage) => stage.progress >= 100).length;
  const totalStages = stageItems.length;
  const percentComplete = Math.round(
    stageItems.reduce((acc, stage) => acc + stage.progress, 0) / totalStages
  );
  const currentStageLabel =
    stageItems.find((stage) => stage.progress < 100)?.label || "Ready for release";

  return {
    percentComplete,
    completedStages,
    totalStages,
    currentStageLabel,
    stageItems
  };
};

export default ProgressOverview;

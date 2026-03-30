import StageEditor from "../components/StageEditor";
import StageTrackerPanel from "../components/StageTrackerPanel";
import TimelineChart from "../components/TimelineChart";
import { useProjects } from "../contexts/ProjectContext";

const PlanningPage = () => {
  const {
    selectedProject,
    generatePlan,
    estimateCost,
    saveStage,
    saving,
    exportDocument,
    updateStageProgress,
    addStageError
  } = useProjects();

  if (!selectedProject) {
    return <div className="text-slate-500">Create a project in Requirements to unlock planning.</div>;
  }

  const planning = selectedProject.stages.planning.content;

  return (
    <div className="space-y-6">
      <div className="grid gap-6 xl:grid-cols-[1.05fr_0.95fr]">
        <StageEditor
          title="Project Planning"
          description="Timeline, milestones, team shape, delivery sequencing, and budget assumptions."
          value={planning}
          onSave={(content) => saveStage("planning", content)}
          actions={[
            <button
              key="refresh-plan"
              type="button"
              onClick={generatePlan}
              disabled={saving}
              className="rounded-full border border-slate-200 px-4 py-2 text-sm text-slate-600"
            >
              Regenerate Plan
            </button>,
            <button
              key="refresh-cost"
              type="button"
              onClick={estimateCost}
              disabled={saving}
              className="rounded-full bg-brand-600 px-4 py-2 text-sm font-medium text-white"
            >
              Refresh Cost
            </button>,
            <button
              key="export-plan"
              type="button"
              onClick={() => exportDocument("plan")}
              className="rounded-full border border-slate-200 px-4 py-2 text-sm text-slate-600"
            >
              Export Plan
            </button>
          ]}
        />
        <div className="space-y-6">
          <TimelineChart items={planning.gantt || []} />
          <StageTrackerPanel
            stageKey="planning"
            stageState={selectedProject.stages.planning}
            onSaveProgress={updateStageProgress}
            onAddError={addStageError}
            saving={saving}
          />
        </div>
      </div>
    </div>
  );
};

export default PlanningPage;

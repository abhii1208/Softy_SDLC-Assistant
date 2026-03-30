import StageEditor from "../components/StageEditor";
import StageTrackerPanel from "../components/StageTrackerPanel";
import { useProjects } from "../contexts/ProjectContext";

const DesignPage = () => {
  const {
    selectedProject,
    generateDesign,
    saveStage,
    saving,
    updateStageProgress,
    addStageError
  } = useProjects();

  if (!selectedProject) {
    return <div className="text-slate-500">Create a project in Requirements to unlock design.</div>;
  }

  return (
    <div className="grid gap-6 xl:grid-cols-[1.05fr_0.95fr]">
      <StageEditor
        title="System Design"
        description="Review the high-level architecture, low-level module layout, APIs, data model, and deployment topology."
        value={selectedProject.stages.design.content}
        onSave={(content) => saveStage("design", content)}
        actions={[
          <button
            key="generate-design"
            type="button"
            onClick={generateDesign}
            disabled={saving}
            className="rounded-full bg-brand-600 px-4 py-2 text-sm font-medium text-white"
          >
            Regenerate Design
          </button>
        ]}
      />
      <StageTrackerPanel
        stageKey="design"
        stageState={selectedProject.stages.design}
        onSaveProgress={updateStageProgress}
        onAddError={addStageError}
        saving={saving}
      />
    </div>
  );
};

export default DesignPage;

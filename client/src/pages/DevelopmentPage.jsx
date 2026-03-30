import StageEditor from "../components/StageEditor";
import StageTrackerPanel from "../components/StageTrackerPanel";
import { useProjects } from "../contexts/ProjectContext";

const DevelopmentPage = () => {
  const { selectedProject, saveStage, updateStageProgress, addStageError, saving } = useProjects();

  if (!selectedProject) {
    return <div className="text-slate-500">Create a project in Requirements to unlock development planning.</div>;
  }

  return (
    <div className="grid gap-6 xl:grid-cols-[1.05fr_0.95fr]">
      <StageEditor
        title="Development Breakdown"
        description="Epics, sprint plan, acceptance criteria, and implementation tooling."
        value={selectedProject.stages.development.content}
        onSave={(content) => saveStage("development", content)}
        actions={[]}
      />
      <StageTrackerPanel
        stageKey="development"
        stageState={selectedProject.stages.development}
        onSaveProgress={updateStageProgress}
        onAddError={addStageError}
        saving={saving}
      />
    </div>
  );
};

export default DevelopmentPage;

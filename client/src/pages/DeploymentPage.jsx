import StageEditor from "../components/StageEditor";
import StageTrackerPanel from "../components/StageTrackerPanel";
import { useProjects } from "../contexts/ProjectContext";

const DeploymentPage = () => {
  const { selectedProject, saveStage, updateStageProgress, addStageError, saving } = useProjects();

  if (!selectedProject) {
    return <div className="text-slate-500">Create a project in Requirements to unlock deployment planning.</div>;
  }

  return (
    <div className="grid gap-6 xl:grid-cols-[1.05fr_0.95fr]">
      <StageEditor
        title="Deployment Plan"
        description="Environment strategy, CI/CD pipeline, observability, rollback steps, and release checklist."
        value={selectedProject.stages.deployment.content}
        onSave={(content) => saveStage("deployment", content)}
        actions={[]}
      />
      <StageTrackerPanel
        stageKey="deployment"
        stageState={selectedProject.stages.deployment}
        onSaveProgress={updateStageProgress}
        onAddError={addStageError}
        saving={saving}
      />
    </div>
  );
};

export default DeploymentPage;

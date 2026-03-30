import StageEditor from "../components/StageEditor";
import StageTrackerPanel from "../components/StageTrackerPanel";
import { useProjects } from "../contexts/ProjectContext";

const TestingPage = () => {
  const { selectedProject, saveStage, updateStageProgress, addStageError, saving } = useProjects();

  if (!selectedProject) {
    return <div className="text-slate-500">Create a project in Requirements to unlock testing strategy.</div>;
  }

  return (
    <div className="grid gap-6 xl:grid-cols-[1.05fr_0.95fr]">
      <StageEditor
        title="Testing Strategy"
        description="Test strategy, key test cases, automation opportunities, and quality gates."
        value={selectedProject.stages.testing.content}
        onSave={(content) => saveStage("testing", content)}
        actions={[]}
      />
      <StageTrackerPanel
        stageKey="testing"
        stageState={selectedProject.stages.testing}
        onSaveProgress={updateStageProgress}
        onAddError={addStageError}
        saving={saving}
      />
    </div>
  );
};

export default TestingPage;

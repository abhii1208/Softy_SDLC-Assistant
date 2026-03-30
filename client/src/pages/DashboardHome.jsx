import { useMemo } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowRight, FileStack, FolderPlus, ShieldAlert } from "lucide-react";
import ChatPanel from "../components/ChatPanel";
import MetricCard from "../components/MetricCard";
import ProgressOverview, {
  buildProjectProgress
} from "../components/ProgressOverview";
import ProjectList from "../components/ProjectList";
import TimelineChart from "../components/TimelineChart";
import { useProjects } from "../contexts/ProjectContext";

const DashboardHome = () => {
  const navigate = useNavigate();
  const {
    projects,
    selectedProject,
    setSelectedProject,
    sendChat,
    saving,
    startNewProject
  } = useProjects();

  const metrics = useMemo(() => {
    if (!selectedProject) {
      return [];
    }

    const totalIssues = Object.values(selectedProject.stages || {}).reduce(
      (acc, stage) => acc + (stage.errorHistory?.length || 0),
      0
    );

    return [
      {
        label: "Project Type",
        value: selectedProject.projectType
      },
      {
        label: "Complexity",
        value: selectedProject.complexity
      },
      {
        label: "Estimated Budget",
        value: selectedProject.costEstimate?.total || "Pending"
      },
      {
        label: "Logged Issues",
        value: totalIssues
      }
    ];
  }, [selectedProject]);

  const progress = useMemo(
    () => buildProjectProgress(selectedProject),
    [selectedProject]
  );

  if (!selectedProject) {
    return (
      <div className="rounded-3xl border border-dashed border-brand-200 bg-brand-50 p-10 text-center">
        <h2 className="text-2xl font-semibold text-slate-900">Create your first Softy project</h2>
        <p className="mt-3 text-slate-600">
          Start a structured project brief with requirements, expectations, and delivery goals.
        </p>
        <button
          type="button"
          onClick={() => {
            startNewProject();
            navigate("/app/requirements");
          }}
          className="mt-6 rounded-full bg-brand-600 px-5 py-3 font-medium text-white"
        >
          New Project
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {metrics.map((item) => (
          <MetricCard key={item.label} {...item} />
        ))}
      </div>

      <ProgressOverview progress={progress} />

      <div className="grid gap-6 xl:grid-cols-[1.05fr_0.95fr]">
        <div className="space-y-6">
          <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-soft">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-sm font-medium text-brand-700">Documentation Hub</p>
                <h2 className="mt-2 text-2xl font-semibold text-slate-900">{selectedProject.title}</h2>
                <p className="mt-3 text-slate-600">{selectedProject.summary}</p>
              </div>
              <button
                type="button"
                onClick={() => {
                  startNewProject();
                  navigate("/app/requirements");
                }}
                className="rounded-full border border-slate-200 px-4 py-2 text-sm font-medium text-slate-700"
              >
                New Project
              </button>
            </div>
            <div className="mt-5 flex flex-wrap gap-2">
              {(selectedProject.tags || []).map((tag) => (
                <span
                  key={tag}
                  className="rounded-full bg-brand-50 px-3 py-1 text-sm text-brand-700"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>

          <div className="grid gap-4 md:grid-cols-3">
            <button
              type="button"
              onClick={() => navigate("/app/requirements")}
              className="rounded-3xl border border-slate-200 bg-white p-5 text-left shadow-soft transition hover:border-brand-200"
            >
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-brand-100 text-brand-700">
                <FileStack size={20} />
              </div>
              <h3 className="mt-4 text-lg font-semibold text-slate-900">Requirements & SRS</h3>
              <p className="mt-2 text-sm text-slate-500">
                Review the analyzed brief, missing requirements, and improvement suggestions.
              </p>
            </button>
            <button
              type="button"
              onClick={() => navigate("/app/planning")}
              className="rounded-3xl border border-slate-200 bg-white p-5 text-left shadow-soft transition hover:border-brand-200"
            >
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-brand-100 text-brand-700">
                <ArrowRight size={20} />
              </div>
              <h3 className="mt-4 text-lg font-semibold text-slate-900">Execution Plan</h3>
              <p className="mt-2 text-sm text-slate-500">
                Move into milestone planning, budget shape, and delivery sequencing.
              </p>
            </button>
            <button
              type="button"
              onClick={() => navigate("/app/testing")}
              className="rounded-3xl border border-slate-200 bg-white p-5 text-left shadow-soft transition hover:border-brand-200"
            >
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-brand-100 text-brand-700">
                <ShieldAlert size={20} />
              </div>
              <h3 className="mt-4 text-lg font-semibold text-slate-900">Quality & Risk</h3>
              <p className="mt-2 text-sm text-slate-500">
                Track risks, test coverage intent, and release readiness in one place.
              </p>
            </button>
          </div>

          <TimelineChart items={selectedProject.stages?.planning?.content?.gantt || []} />

          <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-soft">
            <p className="text-sm font-medium text-brand-700">Live Delivery Notes</p>
            <div className="mt-4 space-y-3">
              {Object.entries(selectedProject.stages || {}).map(([key, stage]) => (
                <div key={key} className="rounded-2xl bg-slate-50 p-4">
                  <div className="flex items-center justify-between gap-3">
                    <p className="font-semibold capitalize text-slate-900">{key}</p>
                    <span className="text-sm text-slate-500">{stage.progress || 0}%</span>
                  </div>
                  <p className="mt-2 text-sm text-slate-500">
                    {stage.notes || "No execution note added yet."}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <ProjectList
            projects={projects}
            selectedProject={selectedProject}
            onSelect={setSelectedProject}
          />
          <button
            type="button"
            onClick={() => {
              startNewProject();
              navigate("/app/requirements");
            }}
            className="flex w-full items-center justify-center gap-2 rounded-3xl border border-dashed border-brand-200 bg-brand-50 px-5 py-5 text-sm font-medium text-brand-700 transition hover:border-brand-400"
          >
            <FolderPlus size={18} />
            Start Another Project
          </button>
          <ChatPanel
            history={selectedProject.chatHistory}
            onSend={sendChat}
            disabled={saving}
          />
        </div>
      </div>
    </div>
  );
};

export default DashboardHome;

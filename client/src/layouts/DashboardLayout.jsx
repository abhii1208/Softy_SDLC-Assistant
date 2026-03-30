import { useEffect } from "react";
import { Link, NavLink, Outlet, useNavigate } from "react-router-dom";
import {
  Boxes,
  ClipboardList,
  FlaskConical,
  LayoutDashboard,
  Plus,
  Rocket,
  ScanSearch,
  Wrench
} from "lucide-react";
import { useAuth } from "../contexts/AuthContext";
import { useProjects } from "../contexts/ProjectContext";
import { buildProjectProgress } from "../components/ProgressOverview";
import SoftyLogo from "../components/SoftyLogo";

const navItems = [
  { to: "/app", label: "Overview", icon: LayoutDashboard },
  { to: "/app/requirements", label: "Requirements", icon: ScanSearch },
  { to: "/app/planning", label: "Planning", icon: ClipboardList },
  { to: "/app/design", label: "Design", icon: Boxes },
  { to: "/app/development", label: "Development", icon: Wrench },
  { to: "/app/testing", label: "Testing", icon: FlaskConical },
  { to: "/app/deployment", label: "Deployment", icon: Rocket }
];

const DashboardLayout = () => {
  const navigate = useNavigate();
  const { user, logout } = useAuth();
  const { fetchProjects, loading, selectedProject, saving, startNewProject } = useProjects();
  const progress = buildProjectProgress(selectedProject);

  useEffect(() => {
    fetchProjects();
  }, []);

  return (
    <div className="min-h-screen bg-transparent px-4 py-4 md:px-6">
      <div className="mx-auto grid min-h-[calc(100vh-2rem)] max-w-7xl gap-4 lg:grid-cols-[280px_1fr]">
        <aside className="rounded-[28px] border border-brand-100 bg-white/90 p-6 shadow-soft backdrop-blur">
          <Link to="/app" className="flex items-center gap-3">
            <SoftyLogo />
          </Link>

          <button
            type="button"
            onClick={() => {
              startNewProject();
              navigate("/app/requirements");
            }}
            className="mt-6 flex w-full items-center justify-center gap-2 rounded-2xl bg-brand-600 px-4 py-3 text-sm font-medium text-white transition hover:bg-brand-700"
          >
            <Plus size={16} />
            New Project
          </button>

          <nav className="mt-8 space-y-2">
            {navItems.map((item) => {
              const Icon = item.icon;
              return (
                <NavLink
                  key={item.to}
                  to={item.to}
                  className={({ isActive }) =>
                    `flex items-center gap-3 rounded-2xl px-4 py-3 text-sm font-medium transition ${
                      isActive
                        ? "bg-brand-600 text-white"
                        : "text-slate-600 hover:bg-brand-50 hover:text-brand-800"
                    }`
                  }
                >
                  <Icon size={18} />
                  {item.label}
                </NavLink>
              );
            })}
          </nav>

          <div className="mt-8 rounded-3xl bg-brand-50 p-4">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-brand-700">
              Active Workspace
            </p>
            <p className="mt-2 text-base font-semibold text-slate-900">
              {selectedProject?.title || "No project selected"}
            </p>
            <p className="mt-1 text-sm text-slate-500">
              {selectedProject?.projectType || "Create a project to begin"}
            </p>
            {selectedProject ? (
              <>
                <div className="mt-4 h-2 rounded-full bg-white/80">
                  <div
                    className="h-2 rounded-full bg-brand-600 transition-all"
                    style={{ width: `${progress.percentComplete}%` }}
                  />
                </div>
                <div className="mt-3 flex items-center justify-between text-xs text-slate-500">
                  <span>{progress.percentComplete}% complete</span>
                  <span>{progress.currentStageLabel}</span>
                </div>
              </>
            ) : null}
          </div>

          {selectedProject ? (
            <div className="mt-4 rounded-3xl border border-slate-200 bg-slate-50 p-4">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-slate-500">
                Stage Status
              </p>
              <div className="mt-3 space-y-2">
                {progress.stageItems.map((stage) => (
                  <div
                    key={stage.key}
                    className="flex items-center justify-between rounded-2xl bg-white px-3 py-2 text-sm"
                  >
                    <span className="text-slate-700">{stage.label}</span>
                    <span
                      className={`rounded-full px-2.5 py-1 text-[11px] font-semibold capitalize ${
                        stage.status === "completed"
                          ? "bg-brand-100 text-brand-800"
                          : stage.status === "edited"
                            ? "bg-emerald-100 text-emerald-800"
                            : "bg-slate-100 text-slate-500"
                      }`}
                    >
                      {stage.status.replace("_", " ")}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          ) : null}
        </aside>

        <main className="rounded-[32px] border border-slate-200 bg-white/80 p-5 shadow-soft backdrop-blur md:p-7">
          <header className="mb-6 flex flex-col gap-4 border-b border-slate-100 pb-6 md:flex-row md:items-center md:justify-between">
            <div>
              <p className="text-sm text-slate-500">Welcome back</p>
              <h1 className="text-3xl font-semibold text-slate-900">{user?.name}</h1>
            </div>
            <div className="flex items-center gap-3">
              {loading || saving ? (
                <div className="rounded-full bg-brand-50 px-4 py-2 text-sm font-medium text-brand-700">
                  AI processing...
                </div>
              ) : null}
              <button
                type="button"
                onClick={() => {
                  logout();
                  navigate("/");
                }}
                className="rounded-full border border-slate-200 px-4 py-2 text-sm font-medium text-slate-600 transition hover:border-brand-200 hover:text-brand-700"
              >
                Logout
              </button>
            </div>
          </header>

          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default DashboardLayout;

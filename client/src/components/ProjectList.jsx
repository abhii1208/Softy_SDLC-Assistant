const ProjectList = ({ projects, selectedProject, onSelect }) => {
  return (
    <div className="rounded-3xl border border-slate-200 bg-white/95 p-5 shadow-soft">
      <div className="mb-4 flex items-center justify-between">
        <h3 className="text-lg font-semibold text-slate-900">Saved Projects</h3>
        <span className="rounded-full bg-brand-50 px-3 py-1 text-xs font-medium text-brand-700">
          {projects.length} total
        </span>
      </div>
      <div className="space-y-3">
        {projects.map((project) => {
          const active = selectedProject?._id === project._id;
          return (
            <button
              key={project._id}
              type="button"
              onClick={() => onSelect(project)}
              className={`w-full rounded-2xl border p-4 text-left transition ${
                active
                  ? "border-brand-500 bg-brand-50"
                  : "border-slate-200 bg-slate-50 hover:border-brand-200 hover:bg-white"
              }`}
            >
              <p className="font-semibold text-slate-900">{project.title}</p>
              <p className="mt-1 text-sm text-slate-500">{project.projectType}</p>
            </button>
          );
        })}
      </div>
    </div>
  );
};

export default ProjectList;

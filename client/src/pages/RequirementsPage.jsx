import { useEffect, useState } from "react";
import {
  CalendarRange,
  FileText,
  Gauge,
  Sparkles,
  Target,
  Wallet
} from "lucide-react";
import StageTrackerPanel from "../components/StageTrackerPanel";
import { useProjects } from "../contexts/ProjectContext";

const sampleProject = {
  title: "Softy Client Delivery Portal",
  clientName: "Northstar Digital",
  domain: "SaaS / Project Delivery",
  requirements:
    "Build a smart web platform where clients submit project ideas and receive AI-generated SDLC documents including SRS, planning, architecture, test strategy, deployment plan, and cost estimation. Include auth, saved projects, editable outputs, PDF export, and a clarification chat.",
  expectations:
    "The product should feel like a professional SaaS workspace, reduce time spent creating project documentation, help consultants align with clients faster, and provide executive-friendly outputs that can be shared immediately.",
  constraints:
    "Launch an MVP within 8 to 12 weeks, keep infrastructure costs moderate, use React plus Node plus MongoDB, and ensure the app works well on both desktop and mobile screens.",
  successMetrics:
    "Reduce manual documentation time by at least 60%, enable project plans to be generated in under 2 minutes, and provide clear visibility into risks, cost, and delivery stages."
};

const briefCards = [
  {
    icon: FileText,
    title: "Requirements",
    text: "Capture the software idea, users, workflows, features, and business logic."
  },
  {
    icon: Target,
    title: "Expectations",
    text: "Describe outcomes, decision-maker needs, budget pressure, and product goals."
  },
  {
    icon: Sparkles,
    title: "Softy Output",
    text: "Generate clean SDLC documentation that is ready to review, export, and refine."
  }
];

const RequirementsPage = () => {
  const {
    analyzeRequirements,
    selectedProject,
    saving,
    exportDocument,
    error,
    draftProject,
    setDraftProject,
    updateStageProgress,
    addStageError
  } = useProjects();
  const [document, setDocument] = useState(null);

  useEffect(() => {
    if (!draftProject.title && !selectedProject) {
      setDraftProject(sampleProject);
    }
  }, []);

  const handleChange = (field, value) => {
    setDraftProject((current) => ({
      ...current,
      [field]: value
    }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    await analyzeRequirements({
      ...draftProject,
      document
    });
  };

  const plan = selectedProject?.stages?.planning?.content;

  return (
    <div className="space-y-6">
      <div className="rounded-[32px] border border-brand-100 bg-[linear-gradient(135deg,#f0fdf4_0%,#ffffff_55%,#ecfdf5_100%)] p-8 shadow-soft">
        <div className="flex flex-col gap-6 xl:flex-row xl:items-end xl:justify-between">
          <div className="max-w-3xl">
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-brand-700">
              New Project Brief
            </p>
            <h2 className="mt-3 text-3xl font-semibold text-slate-900">
              Tell Softy what you want to build and what success should look like.
            </h2>
            <p className="mt-3 text-slate-600">
              Softy combines requirements, expectations, constraints, and success targets to generate a better-defined SDLC documentation package.
            </p>
          </div>
          <button
            type="button"
            onClick={() => setDraftProject(sampleProject)}
            className="rounded-full border border-brand-200 bg-white px-5 py-3 text-sm font-medium text-brand-700 transition hover:border-brand-400"
          >
            Load Sample Brief
          </button>
        </div>

        <div className="mt-6 grid gap-4 md:grid-cols-3">
          {briefCards.map((card) => {
            const Icon = card.icon;
            return (
              <div key={card.title} className="rounded-3xl bg-white/90 p-5 shadow-soft">
                <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-brand-100 text-brand-700">
                  <Icon size={20} />
                </div>
                <h3 className="mt-4 text-lg font-semibold text-slate-900">{card.title}</h3>
                <p className="mt-2 text-sm text-slate-500">{card.text}</p>
              </div>
            );
          })}
        </div>
      </div>

      <div className="grid gap-6 xl:grid-cols-[1.2fr_0.8fr]">
        <form
          onSubmit={handleSubmit}
          className="rounded-3xl border border-slate-200 bg-white p-6 shadow-soft"
        >
          <div className="grid gap-4 md:grid-cols-2">
            <input
              value={draftProject.title}
              onChange={(event) => handleChange("title", event.target.value)}
              placeholder="Project title"
              className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none focus:border-brand-500"
            />
            <input
              value={draftProject.clientName}
              onChange={(event) => handleChange("clientName", event.target.value)}
              placeholder="Client or company name"
              className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none focus:border-brand-500"
            />
          </div>

          <input
            value={draftProject.domain}
            onChange={(event) => handleChange("domain", event.target.value)}
            placeholder="Domain or product area"
            className="mt-4 w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none focus:border-brand-500"
          />

          <div className="mt-4 space-y-4">
            <textarea
              value={draftProject.requirements}
              onChange={(event) => handleChange("requirements", event.target.value)}
              placeholder="Core software requirements"
              className="min-h-[180px] w-full rounded-2xl border border-slate-200 bg-slate-50 p-4 outline-none focus:border-brand-500"
            />
            <textarea
              value={draftProject.expectations}
              onChange={(event) => handleChange("expectations", event.target.value)}
              placeholder="Business expectations, user outcomes, and what the client wants to achieve"
              className="min-h-[150px] w-full rounded-2xl border border-slate-200 bg-slate-50 p-4 outline-none focus:border-brand-500"
            />
            <textarea
              value={draftProject.constraints}
              onChange={(event) => handleChange("constraints", event.target.value)}
              placeholder="Timeline, budget, compliance, platform, or team constraints"
              className="min-h-[130px] w-full rounded-2xl border border-slate-200 bg-slate-50 p-4 outline-none focus:border-brand-500"
            />
            <textarea
              value={draftProject.successMetrics}
              onChange={(event) => handleChange("successMetrics", event.target.value)}
              placeholder="Success metrics and acceptance signals"
              className="min-h-[130px] w-full rounded-2xl border border-slate-200 bg-slate-50 p-4 outline-none focus:border-brand-500"
            />
          </div>

          <label className="mt-4 block rounded-2xl border border-dashed border-brand-200 bg-brand-50 p-4 text-sm text-slate-600">
            Optional upload: project brief in PDF or TXT
            <input
              type="file"
              accept=".pdf,.txt"
              onChange={(event) => setDocument(event.target.files?.[0] || null)}
              className="mt-3 block"
            />
          </label>

          {error ? <p className="mt-4 text-sm text-red-600">{error}</p> : null}

          <div className="mt-6 flex flex-wrap gap-3">
            <button
              type="submit"
              disabled={saving}
              className="rounded-full bg-brand-600 px-6 py-3 font-medium text-white"
            >
              {saving ? "Softy is generating..." : "Generate SDLC Documentation"}
            </button>
            <button
              type="button"
              onClick={() =>
                setDraftProject({
                  title: "",
                  clientName: "",
                  domain: "",
                  requirements: "",
                  expectations: "",
                  constraints: "",
                  successMetrics: ""
                })
              }
              className="rounded-full border border-slate-200 px-5 py-3 text-sm font-medium text-slate-600"
            >
              Clear Form
            </button>
          </div>
        </form>

        <div className="space-y-6">
          <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-soft">
            <div className="flex items-center justify-between gap-4">
              <div>
                <h3 className="text-lg font-semibold text-slate-900">Generated Documentation Snapshot</h3>
                <p className="mt-2 text-sm text-slate-500">
                  Softy analyzes the entered brief and immediately creates the project plan here.
                </p>
              </div>
              {selectedProject ? (
                <div className="flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={() => exportDocument("srs")}
                    className="rounded-full border border-slate-200 px-4 py-2 text-sm text-slate-600"
                  >
                    Download SRS
                  </button>
                  <button
                    type="button"
                    onClick={() => exportDocument("full")}
                    className="rounded-full bg-brand-600 px-4 py-2 text-sm font-medium text-white"
                  >
                    Download Full SDLC
                  </button>
                </div>
              ) : null}
            </div>

            {selectedProject ? (
              <div className="mt-5 space-y-5">
                <div className="rounded-2xl bg-slate-50 p-4">
                  <p className="text-sm font-semibold text-brand-700">Project Summary</p>
                  <p className="mt-2 text-sm text-slate-600">{selectedProject.summary}</p>
                </div>
                <div className="rounded-2xl border border-brand-100 bg-[linear-gradient(135deg,#f0fdf4_0%,#ffffff_100%)] p-5">
                  <div className="flex items-center justify-between gap-3">
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-[0.18em] text-brand-700">
                        PLAN
                      </p>
                      <h4 className="mt-2 text-xl font-semibold text-slate-900">
                        Delivery roadmap generated from the project brief
                      </h4>
                    </div>
                    <button
                      type="button"
                      onClick={() => exportDocument("plan")}
                      className="rounded-full border border-slate-200 bg-white px-4 py-2 text-sm text-slate-600"
                    >
                      Export Plan
                    </button>
                  </div>

                  {plan ? (
                    <div className="mt-5 space-y-5">
                      <div className="grid gap-4 md:grid-cols-2">
                        <div className="rounded-2xl bg-white p-4">
                          <div className="flex items-center gap-2 text-brand-700">
                            <CalendarRange size={18} />
                            <p className="text-sm font-semibold">Timeline</p>
                          </div>
                          <p className="mt-3 text-2xl font-semibold text-slate-900">
                            {plan.timelineWeeks || "-"} weeks
                          </p>
                          <p className="mt-1 text-sm text-slate-500">
                            {plan.timelineMonths ? `${plan.timelineMonths} months` : ""}
                          </p>
                        </div>
                        <div className="rounded-2xl bg-white p-4">
                          <div className="flex items-center gap-2 text-brand-700">
                            <Wallet size={18} />
                            <p className="text-sm font-semibold">Budget</p>
                          </div>
                          <p className="mt-3 text-2xl font-semibold text-slate-900">
                            {selectedProject.costEstimate?.total || "Pending"}
                          </p>
                          <p className="mt-1 text-sm text-slate-500">Presented in INR</p>
                        </div>
                      </div>

                      <div className="grid gap-4 md:grid-cols-2">
                        <div className="rounded-2xl bg-white p-4">
                          <div className="flex items-center gap-2 text-brand-700">
                            <Gauge size={18} />
                            <p className="text-sm font-semibold">Timeline Confidence</p>
                          </div>
                          <p className="mt-3 text-2xl font-semibold text-slate-900">
                            {plan.scheduleAnalysis?.timelineAccuracy || "-"}
                          </p>
                          <p className="mt-1 text-sm text-slate-500">
                            {plan.scheduleAnalysis?.confidence || "Pending"}
                          </p>
                        </div>
                        <div className="rounded-2xl bg-white p-4">
                          <div className="flex items-center gap-2 text-brand-700">
                            <Gauge size={18} />
                            <p className="text-sm font-semibold">Cost Confidence</p>
                          </div>
                          <p className="mt-3 text-2xl font-semibold text-slate-900">
                            {plan.costAnalysis?.costAccuracy || "-"}
                          </p>
                          <p className="mt-1 text-sm text-slate-500">
                            {plan.costAnalysis?.confidence || "Pending"}
                          </p>
                        </div>
                      </div>

                      <div>
                        <p className="text-sm font-semibold text-brand-700">Milestones</p>
                        <div className="mt-3 space-y-3">
                          {(plan.milestones || []).map((item, index) => (
                            <div key={`${item.name}-${index}`} className="rounded-2xl bg-white p-4">
                              <div className="flex items-center justify-between gap-3">
                                <p className="font-semibold text-slate-900">{item.name}</p>
                                <span className="rounded-full bg-brand-50 px-3 py-1 text-xs font-medium text-brand-700">
                                  {item.duration}
                                </span>
                              </div>
                              <p className="mt-2 text-sm text-slate-500">
                                Owner: {item.owner} | Outcome: {item.outcome}
                              </p>
                            </div>
                          ))}
                        </div>
                      </div>

                      <div>
                        <p className="text-sm font-semibold text-brand-700">Stage Cost Distribution</p>
                        <div className="mt-3 space-y-3">
                          {(plan.stageCostDistribution || []).map((item) => (
                            <div key={item.stage} className="rounded-2xl bg-white p-4">
                              <div className="flex items-center justify-between gap-3">
                                <p className="font-semibold text-slate-900">{item.stage}</p>
                                <span className="rounded-full bg-brand-50 px-3 py-1 text-xs font-medium text-brand-700">
                                  {item.amountInr}
                                </span>
                              </div>
                              <p className="mt-2 text-sm text-slate-500">{item.rationale}</p>
                            </div>
                          ))}
                        </div>
                      </div>

                      <div>
                        <p className="text-sm font-semibold text-brand-700">Expected vs Projected Actual</p>
                        <div className="mt-3 space-y-3">
                          {(plan.actualVsExpectedComparison || []).map((item) => (
                            <div key={item.metric} className="rounded-2xl bg-white p-4">
                              <div className="flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
                                <p className="font-semibold text-slate-900">{item.metric}</p>
                                <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-600">
                                  Variance: {item.variance}
                                </span>
                              </div>
                              <div className="mt-3 grid gap-3 md:grid-cols-2">
                                <div className="rounded-2xl bg-slate-50 p-3">
                                  <p className="text-xs font-semibold uppercase tracking-[0.12em] text-slate-500">
                                    Expected
                                  </p>
                                  <p className="mt-1 text-sm text-slate-800">{item.expected}</p>
                                </div>
                                <div className="rounded-2xl bg-slate-50 p-3">
                                  <p className="text-xs font-semibold uppercase tracking-[0.12em] text-slate-500">
                                    Projected Actual
                                  </p>
                                  <p className="mt-1 text-sm text-slate-800">{item.projectedActual}</p>
                                </div>
                              </div>
                              <p className="mt-3 text-sm text-slate-500">{item.interpretation}</p>
                            </div>
                          ))}
                        </div>
                      </div>

                      <div>
                        <p className="text-sm font-semibold text-brand-700">Budget Composition</p>
                        <div className="mt-3 space-y-3">
                          {(plan.budgetBreakdown || []).map((item) => (
                            <div key={item.category} className="rounded-2xl bg-white p-4">
                              <div className="flex items-center justify-between gap-3">
                                <p className="font-semibold text-slate-900">{item.category}</p>
                                <span className="rounded-full bg-brand-50 px-3 py-1 text-xs font-medium text-brand-700">
                                  {item.amountInr}
                                </span>
                              </div>
                              <p className="mt-2 text-sm text-slate-500">{item.notes}</p>
                            </div>
                          ))}
                        </div>
                      </div>

                      <div>
                        <p className="text-sm font-semibold text-brand-700">Delivery Strategy</p>
                        <ul className="mt-3 space-y-2 text-sm text-slate-600">
                          {(plan.deliveryStrategy || []).map((item) => (
                            <li key={item} className="rounded-2xl bg-white px-4 py-3">
                              {item}
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div>
                        <p className="text-sm font-semibold text-brand-700">Cost Assumptions</p>
                        <ul className="mt-3 space-y-2 text-sm text-slate-600">
                          {(plan.costAssumptions || []).map((item) => (
                            <li key={item} className="rounded-2xl bg-white px-4 py-3">
                              {item}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  ) : (
                    <p className="mt-4 text-sm text-slate-500">
                      The plan will appear here as soon as Softy finishes analyzing the entered project brief.
                    </p>
                  )}
                </div>
                <div>
                  <p className="text-sm font-semibold text-brand-700">Missing Requirements</p>
                  <ul className="mt-2 space-y-2 text-sm text-slate-600">
                    {(selectedProject.stages.requirements.content.missingRequirements || []).map((item) => (
                      <li key={item} className="rounded-2xl bg-amber-50 px-4 py-3">
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <p className="text-sm font-semibold text-brand-700">Suggested Improvements</p>
                  <ul className="mt-2 space-y-2 text-sm text-slate-600">
                    {(selectedProject.stages.requirements.content.suggestedImprovements || []).map((item) => (
                      <li key={item} className="rounded-2xl bg-emerald-50 px-4 py-3">
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ) : (
              <p className="mt-6 text-sm text-slate-500">
                No project generated yet. Fill in the brief and Softy will create a structured SDLC package.
              </p>
            )}
          </div>
          {selectedProject ? (
            <StageTrackerPanel
              stageKey="requirements"
              stageState={selectedProject.stages.requirements}
              onSaveProgress={updateStageProgress}
              onAddError={addStageError}
              saving={saving}
            />
          ) : null}
        </div>
      </div>
    </div>
  );
};

export default RequirementsPage;

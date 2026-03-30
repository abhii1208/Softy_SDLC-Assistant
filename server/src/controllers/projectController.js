import Project from "../models/Project.js";
import { dbConnected } from "../config/db.js";
import { streamProjectPdf } from "../services/pdfService.js";
import {
  findMemoryProject,
  listMemoryProjects,
  saveMemoryProject
} from "../services/memoryStore.js";

const stringifyList = (items = []) => items.filter(Boolean).map(String);

const buildSrsSections = (project) => {
  const req = project.stages.requirements.content || {};

  return [
    {
      heading: "Executive Summary",
      paragraphs: [project.summary || req.summary]
    },
    {
      heading: "Functional Requirements",
      bullets: stringifyList(req.functionalRequirements)
    },
    {
      heading: "Non-Functional Requirements",
      bullets: stringifyList(req.nonFunctionalRequirements)
    },
    {
      heading: "Missing Requirements",
      bullets: stringifyList(req.missingRequirements)
    },
    {
      heading: "Suggested Improvements",
      bullets: stringifyList(req.suggestedImprovements)
    },
    {
      heading: "Detailed SRS Sections",
      cards: req.srsSections || [],
      fields: [{ key: "content", label: "Content" }]
    },
    {
      heading: "Risks and Mitigations",
      cards: req.risks || [],
      fields: [
        { key: "impact", label: "Impact" },
        { key: "mitigation", label: "Mitigation" }
      ]
    }
  ];
};

const buildPlanSections = (project) => {
  const plan = project.stages.planning.content || {};

  return [
    {
      heading: "Planning Summary",
      rows: [
        { label: "Timeline", value: `${plan.timelineWeeks || "-"} weeks (${plan.timelineMonths || "-"} months)` },
        { label: "Estimated Budget", value: project.costEstimate?.total || plan.totalCostInr || "-" },
        { label: "Timeline Confidence", value: plan.scheduleAnalysis?.timelineAccuracy || "-" },
        { label: "Cost Confidence", value: plan.costAnalysis?.costAccuracy || "-" }
      ]
    },
    {
      heading: "Effort Breakdown",
      cards: plan.effortBreakdown || [],
      fields: [
        { key: "tasks", label: "Tasks" },
        { key: "effortDays", label: "Effort Days" },
        { key: "team", label: "Team" }
      ]
    },
    {
      heading: "Milestones",
      cards: plan.milestones || [],
      fields: [
        { key: "duration", label: "Duration" },
        { key: "owner", label: "Owner" },
        { key: "outcome", label: "Outcome" }
      ]
    },
    {
      heading: "Stage Cost Distribution",
      cards: plan.stageCostDistribution || [],
      fields: [
        { key: "amountInr", label: "Amount" },
        { key: "rationale", label: "Rationale" }
      ]
    },
    {
      heading: "Budget Composition",
      cards: plan.budgetBreakdown || [],
      fields: [
        { key: "amountInr", label: "Amount" },
        { key: "notes", label: "Notes" }
      ]
    },
    {
      heading: "Expected vs Projected Actual",
      cards: plan.actualVsExpectedComparison || [],
      fields: [
        { key: "expected", label: "Expected" },
        { key: "projectedActual", label: "Projected Actual" },
        { key: "variance", label: "Variance" },
        { key: "interpretation", label: "Interpretation" }
      ]
    },
    {
      heading: "Delivery Strategy",
      bullets: stringifyList(plan.deliveryStrategy)
    },
    {
      heading: "Cost Assumptions",
      bullets: stringifyList(plan.costAssumptions)
    }
  ];
};

const buildDesignSections = (project) => {
  const design = project.stages.design.content || {};
  return [
    {
      heading: "Architecture Overview",
      paragraphs: [design.architectureStyle]
    },
    {
      heading: "High-Level Design",
      bullets: stringifyList(design.highLevelDesign)
    },
    {
      heading: "Low-Level Design",
      bullets: stringifyList(design.lowLevelDesign)
    },
    {
      heading: "System Modules",
      cards: design.modules || [],
      fields: [
        { key: "responsibility", label: "Responsibility" },
        { key: "interfaces", label: "Interfaces" }
      ]
    },
    {
      heading: "API Design",
      cards: design.apiDesign || [],
      fields: [
        { key: "method", label: "Method" },
        { key: "endpoint", label: "Endpoint" },
        { key: "purpose", label: "Purpose" }
      ]
    }
  ];
};

const buildTestingSections = (project) => {
  const testing = project.stages.testing.content || {};
  return [
    {
      heading: "Testing Strategy",
      bullets: stringifyList(testing.testStrategy)
    },
    {
      heading: "Test Cases",
      cards: testing.testCases || [],
      fields: [
        { key: "scenario", label: "Scenario" },
        { key: "type", label: "Type" },
        { key: "expectedResult", label: "Expected Result" }
      ]
    },
    {
      heading: "Automation Plan",
      bullets: stringifyList(testing.automationPlan)
    },
    {
      heading: "Quality Gates",
      bullets: stringifyList(testing.qualityGates)
    }
  ];
};

const buildDeploymentSections = (project) => {
  const deployment = project.stages.deployment.content || {};
  return [
    {
      heading: "Environments",
      bullets: stringifyList(deployment.environments)
    },
    {
      heading: "CI/CD Pipeline",
      bullets: stringifyList(deployment.cicdPipeline)
    },
    {
      heading: "Observability",
      bullets: stringifyList(deployment.observability)
    },
    {
      heading: "Rollback Plan",
      bullets: stringifyList(deployment.rollbackPlan)
    },
    {
      heading: "Release Checklist",
      bullets: stringifyList(deployment.releaseChecklist)
    }
  ];
};

const buildFullSdlcSections = (project) => [
  {
    heading: "Project Progress Snapshot",
    cards: Object.entries(project.stages || {}).map(([key, value]) => ({
      title: key.charAt(0).toUpperCase() + key.slice(1),
      status: value.status,
      progress: `${value.progress || 0}%`,
      notes: value.notes || "No stage notes yet."
    })),
    fields: [
      { key: "status", label: "Status" },
      { key: "progress", label: "Progress" },
      { key: "notes", label: "Notes" }
    ]
  },
  ...buildSrsSections(project),
  ...buildPlanSections(project),
  ...buildDesignSections(project),
  {
    heading: "Development Plan",
    cards: project.stages.development.content?.epics || [],
    fields: [
      { key: "description", label: "Description" },
      { key: "tasks", label: "Tasks" }
    ]
  },
  {
    heading: "Stage Error History",
    cards: Object.entries(project.stages || {})
      .flatMap(([key, value]) =>
        (value.errorHistory || []).map((item) => ({
          title: `${key.charAt(0).toUpperCase() + key.slice(1)}: ${item.title}`,
          severity: item.severity,
          detail: item.detail,
          createdAt: item.createdAt
            ? new Date(item.createdAt).toLocaleString("en-IN")
            : ""
        }))
      ),
    fields: [
      { key: "severity", label: "Severity" },
      { key: "detail", label: "Detail" },
      { key: "createdAt", label: "Logged At" }
    ]
  },
  ...buildTestingSections(project),
  ...buildDeploymentSections(project)
];

export const getProjects = async (req, res, next) => {
  try {
    const projects = dbConnected
      ? await Project.find({ owner: req.user._id }).sort({ updatedAt: -1 })
      : listMemoryProjects(req.user._id || req.user.id);
    res.json(projects);
  } catch (error) {
    next(error);
  }
};

export const getProjectById = async (req, res, next) => {
  try {
    const ownerId = req.user._id || req.user.id;
    const project = dbConnected
      ? await Project.findOne({
          _id: req.params.id,
          owner: ownerId
        })
      : findMemoryProject(req.params.id, ownerId);

    if (!project) {
      const error = new Error("Project not found");
      error.statusCode = 404;
      throw error;
    }

    res.json(project);
  } catch (error) {
    next(error);
  }
};

export const updateProjectStage = async (req, res, next) => {
  try {
    const { stage, content, status, progress, notes } = req.body;
    const ownerId = req.user._id || req.user.id;
    const project = dbConnected
      ? await Project.findOne({
          _id: req.params.id,
          owner: ownerId
        })
      : findMemoryProject(req.params.id, ownerId);

    if (!project) {
      const error = new Error("Project not found");
      error.statusCode = 404;
      throw error;
    }

    project.stages[stage] = {
      ...project.stages[stage],
      status: status || (content ? "edited" : project.stages[stage].status),
      progress:
        typeof progress === "number"
          ? Math.min(100, Math.max(0, progress))
          : project.stages[stage].progress,
      content: content ?? project.stages[stage].content,
      notes: notes ?? project.stages[stage].notes,
      updatedAt: new Date()
    };

    if (dbConnected) {
      await project.save();
    } else {
      saveMemoryProject(project);
    }
    res.json(project);
  } catch (error) {
    next(error);
  }
};

export const addProjectStageError = async (req, res, next) => {
  try {
    const { stage, title, detail, severity } = req.body;
    const ownerId = req.user._id || req.user.id;
    const project = dbConnected
      ? await Project.findOne({
          _id: req.params.id,
          owner: ownerId
        })
      : findMemoryProject(req.params.id, ownerId);

    if (!project) {
      const error = new Error("Project not found");
      error.statusCode = 404;
      throw error;
    }

    project.stages[stage].errorHistory = project.stages[stage].errorHistory || [];
    project.stages[stage].errorHistory.push({
      title,
      detail,
      severity: severity || "medium",
      createdAt: new Date()
    });
    project.stages[stage].status =
      project.stages[stage].status === "completed" ? "in_progress" : project.stages[stage].status;
    project.stages[stage].updatedAt = new Date();

    if (dbConnected) {
      await project.save();
    } else {
      saveMemoryProject(project);
    }

    res.json(project);
  } catch (error) {
    next(error);
  }
};

export const exportProjectDocument = async (req, res, next) => {
  try {
    const ownerId = req.user._id || req.user.id;
    const project = dbConnected
      ? await Project.findOne({
          _id: req.params.id,
          owner: ownerId
        })
      : findMemoryProject(req.params.id, ownerId);

    if (!project) {
      const error = new Error("Project not found");
      error.statusCode = 404;
      throw error;
    }

    const type = req.params.type;
    const sections =
      type === "srs"
        ? buildSrsSections(project)
        : type === "plan"
          ? buildPlanSections(project)
          : buildFullSdlcSections(project);

    streamProjectPdf({
      title: `${project.title} ${type === "full" ? "SDLC Pack" : type.toUpperCase()}`,
      subtitle: `Generated by Softy Smart SDLC Assistant | Project Type: ${project.projectType || "-"}`,
      sections,
      res
    });
  } catch (error) {
    next(error);
  }
};

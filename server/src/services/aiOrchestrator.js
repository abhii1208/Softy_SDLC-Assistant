import { createFallbackOutputs } from "./fallbackData.js";
import { callOpenAIForJson } from "./openaiService.js";
import { buildPromptBundle } from "./promptTemplates.js";

const normalizeInrValue = (value) => {
  if (typeof value === "number") {
    return new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 0
    }).format(value);
  }

  return value;
};

const mergeProjectOutputs = (project, outputs, aiProvider) => {
  project.projectType = outputs.projectType || project.projectType;
  project.summary = outputs.summary || project.summary;
  project.tags = outputs.tags || project.tags || [];
  project.complexity = outputs.costEstimate?.complexity || project.complexity;
  project.riskAnalysis = { risks: outputs.requirements.risks };
  project.costEstimate = outputs.costEstimate;
  project.aiProvider = aiProvider;
  project.stages.requirements = {
    status: "completed",
    progress: 100,
    content: outputs.requirements,
    notes: project.stages?.requirements?.notes || "Requirement baseline approved.",
    errorHistory: project.stages?.requirements?.errorHistory || [],
    updatedAt: new Date()
  };
  project.stages.planning = {
    status: project.stages?.planning?.progress > 0 ? project.stages.planning.status : "in_progress",
    progress: project.stages?.planning?.progress > 0 ? project.stages.planning.progress : 30,
    content: outputs.planning,
    notes: project.stages?.planning?.notes || "Project plan generated and ready for execution updates.",
    errorHistory: project.stages?.planning?.errorHistory || [],
    updatedAt: new Date()
  };
  project.stages.design = {
    status: project.stages?.design?.status || "not_started",
    progress: project.stages?.design?.progress || 0,
    content: outputs.design,
    notes: project.stages?.design?.notes || "",
    errorHistory: project.stages?.design?.errorHistory || [],
    updatedAt: new Date()
  };
  project.stages.development = {
    status: project.stages?.development?.status || "not_started",
    progress: project.stages?.development?.progress || 0,
    content: outputs.development,
    notes: project.stages?.development?.notes || "",
    errorHistory: project.stages?.development?.errorHistory || [],
    updatedAt: new Date()
  };
  project.stages.testing = {
    status: project.stages?.testing?.status || "not_started",
    progress: project.stages?.testing?.progress || 0,
    content: outputs.testing,
    notes: project.stages?.testing?.notes || "",
    errorHistory: project.stages?.testing?.errorHistory || [],
    updatedAt: new Date()
  };
  project.stages.deployment = {
    status: project.stages?.deployment?.status || "not_started",
    progress: project.stages?.deployment?.progress || 0,
    content: outputs.deployment,
    notes: project.stages?.deployment?.notes || "",
    errorHistory: project.stages?.deployment?.errorHistory || [],
    updatedAt: new Date()
  };
  return project;
};

export const generateAllArtifacts = async (project) => {
  const fallback = createFallbackOutputs(project.requirementText);

  if (!process.env.OPENAI_API_KEY) {
    return {
      project: mergeProjectOutputs(project, fallback, "fallback"),
      outputs: fallback
    };
  }

  try {
    const requirements = await callOpenAIForJson(
      buildPromptBundle({
        requirementText: project.requirementText,
        context: {}
      }).requirements
    );

    const planning = await callOpenAIForJson(
      buildPromptBundle({
        requirementText: project.requirementText,
        context: { requirements }
      }).planning
    );

    const design = await callOpenAIForJson(
      buildPromptBundle({
        requirementText: project.requirementText,
        context: { requirements, planning }
      }).design
    );

    const development = await callOpenAIForJson(
      buildPromptBundle({
        requirementText: project.requirementText,
        context: { requirements, planning, design }
      }).development
    );

    const testing = await callOpenAIForJson(
      buildPromptBundle({
        requirementText: project.requirementText,
        context: { requirements, planning, design, development }
      }).testing
    );

    const deployment = await callOpenAIForJson(
      buildPromptBundle({
        requirementText: project.requirementText,
        context: { requirements, planning, design, development, testing }
      }).deployment
    );

    const numericBudget =
      planning?.budgetBreakdown?.reduce((acc, item) => {
        const value = Number(String(item.amountInr ?? item.amount).replace(/[^\d.]/g, ""));
        return acc + (Number.isFinite(value) ? value : 0);
      }, 0) || null;

    const normalizedPlanning = {
      ...fallback.planning,
      ...planning,
      stageCostDistribution:
        planning?.stageCostDistribution?.map((item) => ({
          ...item,
          amountInr: normalizeInrValue(item.amountInr)
        })) || fallback.planning.stageCostDistribution,
      budgetBreakdown:
        planning?.budgetBreakdown?.map((item) => ({
          ...item,
          amountInr: normalizeInrValue(item.amountInr)
        })) || fallback.planning.budgetBreakdown,
      totalCostInr: normalizeInrValue(planning?.totalCostInr) || fallback.planning.totalCostInr
    };

    const outputs = {
      projectType: requirements.projectType || fallback.projectType,
      summary: requirements.summary || fallback.summary,
      tags: requirements.techStackSuggestions?.slice(0, 4) || fallback.tags,
      requirements: {
        ...fallback.requirements,
        ...requirements
      },
      planning: {
        ...normalizedPlanning
      },
      design: {
        ...fallback.design,
        ...design
      },
      development: {
        ...fallback.development,
        ...development
      },
      testing: {
        ...fallback.testing,
        ...testing
      },
      deployment: {
        ...fallback.deployment,
        ...deployment
      },
      costEstimate: {
        ...fallback.costEstimate,
        total: numericBudget
          ? new Intl.NumberFormat("en-IN", {
              style: "currency",
              currency: "INR",
              maximumFractionDigits: 0
            }).format(numericBudget)
          : fallback.costEstimate.total,
        currency: "INR",
        assumptions: fallback.costEstimate.assumptions,
        complexity: fallback.costEstimate.complexity,
        stageCostDistribution:
          normalizedPlanning.stageCostDistribution || fallback.costEstimate.stageCostDistribution
      }
    };

    return {
      project: mergeProjectOutputs(project, outputs, "openai"),
      outputs
    };
  } catch (error) {
    console.error("OpenAI generation failed, using fallback data", error);
    return {
      project: mergeProjectOutputs(project, fallback, "fallback"),
      outputs: fallback
    };
  }
};

export const generateStageArtifact = async (project, stage) => {
  const { outputs } = await generateAllArtifacts(project);

  if (stage === "planning") {
    project.costEstimate = outputs.costEstimate;
    project.stages.planning = {
      status: project.stages.planning?.status || "in_progress",
      progress: project.stages.planning?.progress || 30,
      content: outputs.planning,
      notes: project.stages.planning?.notes || "Plan regenerated.",
      errorHistory: project.stages.planning?.errorHistory || [],
      updatedAt: new Date()
    };
  }

  if (stage === "design") {
    project.stages.design = {
      status: project.stages.design?.status || "not_started",
      progress: project.stages.design?.progress || 0,
      content: outputs.design,
      notes: project.stages.design?.notes || "Design baseline regenerated.",
      errorHistory: project.stages.design?.errorHistory || [],
      updatedAt: new Date()
    };
  }

  return { project, output: outputs[stage] || outputs.costEstimate };
};

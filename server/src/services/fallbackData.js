const formatInr = (amount) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0
  }).format(Math.round(amount));

const round = (value) => Math.round(value);

const countMatches = (text, patterns) =>
  patterns.reduce(
    (acc, pattern) => acc + (text.includes(pattern) ? 1 : 0),
    0
  );

const estimateProjectProfile = (requirementText) => {
  const text = requirementText.toLowerCase();

  const featureScore =
    countMatches(text, [
      "dashboard",
      "workflow",
      "report",
      "analytics",
      "export",
      "chat",
      "approval",
      "admin",
      "role",
      "notification",
      "payment",
      "integration",
      "api",
      "upload",
      "mobile",
      "ai",
      "ml",
      "search",
      "real-time",
      "multilingual",
      "compliance"
    ]) + Math.ceil(requirementText.length / 350);

  const integrationScore = countMatches(text, [
    "payment",
    "third-party",
    "erp",
    "crm",
    "slack",
    "email",
    "sms",
    "api",
    "webhook",
    "openai",
    "gemini",
    "aws"
  ]);

  const qualityScore = countMatches(text, [
    "security",
    "performance",
    "responsive",
    "audit",
    "compliance",
    "scale",
    "availability",
    "ci/cd",
    "testing",
    "automation"
  ]);

  const complexityScore = featureScore + integrationScore * 2 + qualityScore * 1.5;
  const projectType = text.includes("mobile")
    ? "Mobile Application"
    : text.includes("ml") || text.includes("ai")
      ? "AI-Enabled Software Platform"
      : "Web Application";

  const complexity =
    complexityScore >= 22 ? "High" : complexityScore >= 14 ? "Medium" : "Moderate";

  return {
    projectType,
    complexity,
    complexityScore,
    featureScore,
    integrationScore,
    qualityScore
  };
};

const buildPlanning = (profile) => {
  const baseWeeks = 4;
  const requirementsWeeks = Math.max(1, round(profile.featureScore * 0.18));
  const planningWeeks = Math.max(1, round(profile.integrationScore * 0.2 + 1));
  const designWeeks = Math.max(1, round(profile.complexityScore * 0.1));
  const developmentWeeks = Math.max(3, round(profile.complexityScore * 0.38));
  const testingWeeks = Math.max(1, round(profile.qualityScore * 0.28 + 1));
  const deploymentWeeks = Math.max(1, round(profile.integrationScore * 0.15 + 1));

  const stageWeeks = {
    requirements: requirementsWeeks,
    planning: planningWeeks,
    design: designWeeks,
    development: developmentWeeks,
    testing: testingWeeks,
    deployment: deploymentWeeks
  };

  const timelineWeeks =
    baseWeeks +
    requirementsWeeks +
    planningWeeks +
    designWeeks +
    developmentWeeks +
    testingWeeks +
    deploymentWeeks;

  const team = {
    analyst: 1,
    architect: profile.complexity === "High" ? 1 : 0.5,
    engineer: profile.complexity === "High" ? 3 : profile.complexity === "Medium" ? 2 : 1.5,
    qa: profile.qualityScore >= 5 ? 1.5 : 1,
    devops: profile.integrationScore >= 3 ? 1 : 0.5,
    pm: 1
  };

  const weeklyRates = {
    analyst: 18000,
    architect: 35000,
    engineer: 28000,
    qa: 18000,
    devops: 25000,
    pm: 22000
  };

  const stageCostDistribution = [
    {
      stage: "Requirements",
      amount: requirementsWeeks * (weeklyRates.analyst + weeklyRates.pm * 0.5),
      rationale: "Requirement discovery, clarification workshops, and SRS definition."
    },
    {
      stage: "Planning",
      amount: planningWeeks * (weeklyRates.pm + weeklyRates.analyst * 0.5),
      rationale: "Milestone planning, resource allocation, and delivery roadmap."
    },
    {
      stage: "Design",
      amount: designWeeks * (weeklyRates.architect + weeklyRates.engineer * 0.5),
      rationale: "Architecture, data model, API structure, and technical design."
    },
    {
      stage: "Development",
      amount: developmentWeeks * (weeklyRates.engineer * team.engineer + weeklyRates.pm * 0.35),
      rationale: "Frontend, backend, integrations, and implementation effort."
    },
    {
      stage: "Testing",
      amount: testingWeeks * (weeklyRates.qa * team.qa + weeklyRates.engineer * 0.35),
      rationale: "Functional validation, regression testing, and automation coverage."
    },
    {
      stage: "Deployment",
      amount: deploymentWeeks * (weeklyRates.devops * team.devops + weeklyRates.engineer * 0.25),
      rationale: "Release pipeline, cloud setup, hardening, and production rollout."
    }
  ].map((item) => ({
    ...item,
    amount: round(item.amount)
  }));

  const contingency = round(stageCostDistribution.reduce((acc, item) => acc + item.amount, 0) * 0.12);
  const toolsAndInfra = round(35000 + profile.integrationScore * 8000 + profile.qualityScore * 5000);

  const budgetBreakdown = [
    {
      category: "Delivery Team",
      amountInr: round(stageCostDistribution.reduce((acc, item) => acc + item.amount, 0)),
      notes: "Combined effort across all SDLC stages."
    },
    {
      category: "Infrastructure & Tooling",
      amountInr: toolsAndInfra,
      notes: "Hosting, CI/CD, observability, storage, and collaboration tools."
    },
    {
      category: "Contingency Reserve",
      amountInr: contingency,
      notes: "Buffer for requirement churn, review cycles, and unexpected integration work."
    }
  ];

  const totalCostInr = budgetBreakdown.reduce((acc, item) => acc + item.amountInr, 0);
  const timelineAccuracy = Math.max(68, 92 - profile.integrationScore * 4 - profile.featureScore);
  const costAccuracy = Math.max(65, 90 - profile.integrationScore * 5 - Math.round(profile.qualityScore * 1.5));
  const projectedActualWeeks = round(timelineWeeks * (1 + (100 - timelineAccuracy) / 220));
  const projectedActualCost = round(totalCostInr * (1 + (100 - costAccuracy) / 180));

  const effortBreakdown = [
    {
      stage: "Requirements",
      tasks: "Stakeholder interviews, scoping, ambiguity review, SRS drafting",
      effortDays: requirementsWeeks * 5,
      team: "Business Analyst + PM"
    },
    {
      stage: "Planning",
      tasks: "Roadmap, milestone mapping, dependency planning, delivery sequencing",
      effortDays: planningWeeks * 5,
      team: "PM + Analyst"
    },
    {
      stage: "Design",
      tasks: "Architecture definition, APIs, modules, data structures, security review",
      effortDays: designWeeks * 5,
      team: "Architect + Lead Engineer"
    },
    {
      stage: "Development",
      tasks: "Core feature implementation, integrations, UI, backend, validation",
      effortDays: developmentWeeks * 5 * Math.ceil(team.engineer),
      team: `${team.engineer} Engineers`
    },
    {
      stage: "Testing",
      tasks: "Test design, execution, bug fixing support, regression and automation",
      effortDays: testingWeeks * 5 * Math.ceil(team.qa),
      team: `${team.qa} QA`
    },
    {
      stage: "Deployment",
      tasks: "CI/CD setup, infrastructure provisioning, monitoring, release readiness",
      effortDays: deploymentWeeks * 5,
      team: "DevOps + Lead Engineer"
    }
  ];

  const milestones = [
    {
      name: "Discovery Complete",
      duration: `${requirementsWeeks} weeks`,
      owner: "Business Analyst",
      outcome: "Validated requirement baseline"
    },
    {
      name: "Project Plan Approved",
      duration: `${planningWeeks} weeks`,
      owner: "Project Manager",
      outcome: "Milestones, budget, and resourcing agreed"
    },
    {
      name: "Architecture Finalized",
      duration: `${designWeeks} weeks`,
      owner: "Solutions Architect",
      outcome: "HLD, LLD, and technical risks documented"
    },
    {
      name: "Build Complete",
      duration: `${developmentWeeks} weeks`,
      owner: "Engineering Team",
      outcome: "Feature-complete implementation"
    },
    {
      name: "QA Sign-off",
      duration: `${testingWeeks} weeks`,
      owner: "QA Lead",
      outcome: "Critical test coverage and release approval"
    },
    {
      name: "Production Launch",
      duration: `${deploymentWeeks} weeks`,
      owner: "DevOps",
      outcome: "Stable deployment with monitoring"
    }
  ];

  let cursor = 1;
  const gantt = Object.entries(stageWeeks).map(([stage, weeks]) => {
    const item = {
      task: `${stage.charAt(0).toUpperCase() + stage.slice(1)} Phase`,
      startWeek: cursor,
      endWeek: cursor + weeks - 1,
      stream: stage.charAt(0).toUpperCase() + stage.slice(1)
    };
    cursor += weeks;
    return item;
  });

  return {
    timelineWeeks,
    timelineMonths: (timelineWeeks / 4.3).toFixed(1),
    effortBreakdown,
    milestones,
    gantt,
    teamPlan: [
      `Business Analyst: ${team.analyst}`,
      `Project Manager: ${team.pm}`,
      `Solutions Architect: ${team.architect}`,
      `Engineers: ${team.engineer}`,
      `QA: ${team.qa}`,
      `DevOps: ${team.devops}`
    ],
    costDrivers: [
      "Feature breadth and workflow complexity",
      "Integration depth and external APIs",
      "Testing and release hardening effort",
      "Cloud and delivery tooling overhead"
    ],
    stageCostDistribution: stageCostDistribution.map((item) => ({
      stage: item.stage,
      amountInr: formatInr(item.amount),
      rationale: item.rationale
    })),
    budgetBreakdown: budgetBreakdown.map((item) => ({
      ...item,
      amountInr: formatInr(item.amountInr)
    })),
    totalCostInr: formatInr(totalCostInr),
    costAssumptions: [
      "Rates reflect a typical India-based delivery team for custom software execution.",
      "Estimate assumes one primary release and moderate requirement churn.",
      "Actuals vary if compliance, third-party integration, or change requests expand scope."
    ],
    scheduleAnalysis: {
      expectedCompletionWeeks: timelineWeeks,
      confidence: timelineAccuracy >= 85 ? "High" : timelineAccuracy >= 75 ? "Medium" : "Guarded",
      timelineAccuracy: `${timelineAccuracy}%`,
      keyDrivers: [
        "Scope breadth",
        "Integration complexity",
        "Decision turnaround time",
        "Testing intensity"
      ]
    },
    costAnalysis: {
      expectedBudgetInr: formatInr(totalCostInr),
      confidence: costAccuracy >= 85 ? "High" : costAccuracy >= 75 ? "Medium" : "Guarded",
      costAccuracy: `${costAccuracy}%`,
      keyDrivers: [
        "Team size and duration",
        "Architecture depth",
        "Automation requirements",
        "Infrastructure and deployment needs"
      ]
    },
    actualVsExpectedComparison: [
      {
        metric: "Timeline",
        expected: `${timelineWeeks} weeks`,
        projectedActual: `${projectedActualWeeks} weeks`,
        variance: `${projectedActualWeeks - timelineWeeks} weeks`,
        interpretation:
          projectedActualWeeks === timelineWeeks
            ? "Current scope appears tightly estimated."
            : "Delivery may slip if requirements expand or approvals slow down."
      },
      {
        metric: "Budget",
        expected: formatInr(totalCostInr),
        projectedActual: formatInr(projectedActualCost),
        variance: formatInr(projectedActualCost - totalCostInr),
        interpretation:
          projectedActualCost === totalCostInr
            ? "Budget alignment is currently strong."
            : "Additional effort may be needed for scope, QA, or deployment risk."
      },
      {
        metric: "Timeline Accuracy",
        expected: "Planned estimate",
        projectedActual: `${timelineAccuracy}% confidence`,
        variance: `${100 - timelineAccuracy}% uncertainty`,
        interpretation: "Higher uncertainty is usually driven by ambiguity and integration load."
      },
      {
        metric: "Cost Accuracy",
        expected: "Planned estimate",
        projectedActual: `${costAccuracy}% confidence`,
        variance: `${100 - costAccuracy}% uncertainty`,
        interpretation: "Budget confidence improves when scope, team, and tooling are fully defined."
      }
    ],
    deliveryStrategy: [
      "Lock the requirement baseline early and review assumptions before development starts.",
      "Run milestone demos every 1 to 2 weeks to control timeline drift.",
      "Prioritize automation and staging validation to keep release cost under control."
    ]
  };
};

export const createFallbackOutputs = (requirementText) => {
  const profile = estimateProjectProfile(requirementText);
  const planning = buildPlanning(profile);

  return {
    projectType: profile.projectType,
    summary:
      "Softy analyzed the submitted brief, identified the likely delivery complexity, and generated a stage-based SDLC plan with timeline, cost, risks, and implementation guidance.",
    tags: [
      profile.projectType,
      profile.complexity,
      "Planning",
      "Cost Analysis"
    ],
    requirements: {
      projectType: profile.projectType,
      summary:
        "The system should gather requirements, validate ambiguity, and convert the brief into usable SDLC artifacts for execution and review.",
      functionalRequirements: [
        "Capture a structured project brief with domain, expectations, constraints, and success metrics.",
        "Generate requirement analysis, project plan, design, cost estimate, testing strategy, and deployment guidance.",
        "Provide downloadable, review-ready documentation for stakeholders.",
        "Support project history, iterative refinement, and chat-based clarification."
      ],
      nonFunctionalRequirements: [
        "Responsive interface for desktop and mobile.",
        "Stable generation flow with graceful fallback behavior.",
        "Clear visibility into timeline confidence and cost confidence."
      ],
      ambiguities: [
        "Detailed user roles and access permissions need confirmation.",
        "Performance and scale expectations should be quantified.",
        "External integrations and reporting depth may affect delivery effort."
      ],
      conflicts: [],
      missingRequirements: [
        "Exact peak usage expectations.",
        "Compliance or regulatory requirements if applicable.",
        "Support and maintenance expectations after launch."
      ],
      suggestedImprovements: [
        "Confirm stakeholder approval cycles because they directly influence timeline accuracy.",
        "Prioritize the first release scope to improve budget certainty.",
        "List required integrations and reporting needs to tighten design and testing estimates."
      ],
      srsSections: [
        {
          title: "Project Scope",
          content:
            "Build a software solution that transforms a user brief into a planned and executable product delivery package."
        },
        {
          title: "Business Objectives",
          content:
            "Shorten project discovery, improve scope clarity, and create review-ready SDLC documentation quickly."
        },
        {
          title: "Execution Constraints",
          content:
            "The plan should reflect scope, architecture, testing burden, and deployment work rather than relying on fixed assumptions."
        }
      ],
      risks: [
        {
          title: "Scope expansion",
          impact: "High",
          mitigation: "Freeze MVP boundaries and re-estimate on change requests."
        },
        {
          title: "Integration uncertainty",
          impact: "Medium",
          mitigation: "Validate external dependencies before the build phase."
        },
        {
          title: "Timeline drift",
          impact: "Medium",
          mitigation: "Use milestone checkpoints and fast stakeholder feedback loops."
        }
      ],
      techStackSuggestions: [
        "React with Tailwind CSS for the planning workspace UI.",
        "Node.js and Express for orchestration and export APIs.",
        "MongoDB for flexible project and artifact persistence.",
        "OpenAI or another LLM provider for requirement analysis and SDLC generation."
      ]
    },
    planning,
    design: {
      architectureStyle: "Modular client-server architecture with AI orchestration and document generation",
      highLevelDesign: [
        "Softy dashboard captures brief inputs and presents SDLC outputs by stage.",
        "Backend orchestrates prompt chaining, plan generation, exports, and project storage.",
        "Planning analysis feeds design, development, testing, and deployment recommendations."
      ],
      lowLevelDesign: [
        "Separate intake, planning, design, and export modules keep the system maintainable.",
        "Each project stores stage outputs independently for refinement and versioning.",
        "Planning artifacts drive downstream delivery and budget views."
      ],
      modules: [
        { name: "Brief Intake", responsibility: "Collect requirements and business expectations", interfaces: "Project creation flow" },
        { name: "Planning Engine", responsibility: "Estimate timeline, budget, and stage distribution", interfaces: "Analyze and planning APIs" },
        { name: "Documentation Workspace", responsibility: "Present editable SDLC outputs", interfaces: "Dashboard routes and stage editor" }
      ],
      dataModel: [
        { entity: "User", fields: "name, email, password" },
        { entity: "Project", fields: "title, requirementText, stages, costEstimate, riskAnalysis" }
      ],
      apiDesign: [
        { method: "POST", endpoint: "/api/analyze-requirements", purpose: "Analyze a new project brief and generate SDLC outputs" },
        { method: "POST", endpoint: "/api/generate-plan", purpose: "Regenerate planning analysis" },
        { method: "POST", endpoint: "/api/estimate-cost", purpose: "Refresh budget and cost distribution" }
      ],
      deploymentArchitecture: [
        "Frontend on a static host",
        "Backend as a Node.js service",
        "MongoDB or in-memory demo mode for local runs"
      ],
      securityConsiderations: [
        "Protect project data with JWT auth.",
        "Validate uploaded files and sanitize stored text.",
        "Keep API keys and database credentials in environment variables."
      ]
    },
    development: {
      epics: [
        {
          name: "Project Intake & Analysis",
          description: "Capture structured project details and transform them into SDLC outputs.",
          tasks: ["Project brief form", "Requirement analyzer", "Plan generator"]
        },
        {
          name: "Execution Workspace",
          description: "Enable project review, refinement, and exports.",
          tasks: ["Dashboard", "Stage editor", "PDF export", "Project history"]
        }
      ],
      sprintPlan: [
        { sprint: "Sprint 1", goal: "Discovery and foundations", deliverables: ["Brief intake", "Requirement analysis", "Auth"] },
        { sprint: "Sprint 2", goal: "Planning and design", deliverables: ["Timeline estimator", "Cost analysis", "Architecture outputs"] },
        { sprint: "Sprint 3", goal: "Delivery readiness", deliverables: ["Testing strategy", "Deployment plan", "Exports and polish"] }
      ],
      acceptanceCriteria: [
        "The system should generate a plan directly from the new project brief.",
        "The user should see stage-wise cost distribution in INR.",
        "Timeline and budget confidence should be visible in the plan output."
      ],
      devTools: ["Vite", "Tailwind CSS", "Express", "MongoDB", "LLM API", "PDFKit"]
    },
    testing: {
      testStrategy: [
        "Validate timeline and cost generation across small, medium, and high-complexity projects.",
        "Check export content for SRS and planning documents.",
        "Verify stage edits and project retrieval work consistently."
      ],
      testCases: [
        { id: "TC-001", scenario: "Analyze structured project brief", type: "Integration", expectedResult: "Requirements and planning data are generated in a single flow" },
        { id: "TC-002", scenario: "Show INR cost breakdown", type: "UI/API", expectedResult: "Stage-wise cost distribution appears with rupee values" },
        { id: "TC-003", scenario: "Compare expected vs projected actuals", type: "UI", expectedResult: "Timeline and cost comparison metrics render clearly" }
      ],
      automationPlan: [
        "API-level tests for planning payload schema",
        "Component tests for plan summary rendering",
        "End-to-end tests for new project generation"
      ],
      qualityGates: [
        "All planning fields are present and readable.",
        "Timeline, stage cost, and comparison analysis render without null states.",
        "Exports succeed for both SRS and planning documents."
      ]
    },
    deployment: {
      environments: ["Local", "Staging", "Production"],
      cicdPipeline: [
        "Install dependencies",
        "Run API and UI tests",
        "Build frontend",
        "Deploy backend and static frontend",
        "Run smoke checks on health and project creation"
      ],
      observability: [
        "Track API health and generation failures",
        "Monitor export errors",
        "Capture usage of project generation and plan regeneration"
      ],
      rollbackPlan: [
        "Preserve previous deployment artifact",
        "Rollback if project generation or auth fails in smoke tests",
        "Restore stable environment variables and service configuration"
      ],
      releaseChecklist: [
        "Verify API health endpoint",
        "Verify project creation flow",
        "Verify export and planning outputs in production"
      ]
    },
    costEstimate: {
      total: planning.totalCostInr,
      currency: "INR",
      assumptions: planning.costAssumptions,
      complexity: profile.complexity,
      stageCostDistribution: planning.stageCostDistribution
    }
  };
};

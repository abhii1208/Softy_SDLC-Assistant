export const buildPromptBundle = ({ requirementText, context }) => ({
  requirements: `
You are an expert SDLC analyst. Analyze the following project requirements.
Return strictly valid JSON with:
- projectType
- summary
- functionalRequirements (array of strings)
- nonFunctionalRequirements (array of strings)
- ambiguities (array of strings)
- conflicts (array of strings)
- missingRequirements (array of strings)
- suggestedImprovements (array of strings)
- srsSections (array of objects with title and content)
- risks (array of objects with title, impact, mitigation)
- techStackSuggestions (array of strings)

Requirements:
${requirementText}
`,
  planning: `
You are a technical program manager. Use the requirement analysis below and generate planning output.
Return strictly valid JSON with:
- timelineWeeks
- timelineMonths
- effortBreakdown (array of objects with stage, tasks, effortDays, team)
- milestones (array of objects with name, duration, owner, outcome)
- gantt (array of objects with task, startWeek, endWeek, stream)
- teamPlan (array of strings)
- costDrivers (array of strings)
- stageCostDistribution (array of objects with stage, amountInr, rationale)
- budgetBreakdown (array of objects with category, amountInr, notes)
- totalCostInr
- costAssumptions (array of strings)
- scheduleAnalysis (object with expectedCompletionWeeks, confidence, timelineAccuracy, keyDrivers)
- costAnalysis (object with expectedBudgetInr, confidence, costAccuracy, keyDrivers)
- actualVsExpectedComparison (array of objects with metric, expected, projectedActual, variance, interpretation)
- deliveryStrategy (array of strings)

Important:
- Do not use USD. Use INR only.
- Derive timeline and cost from complexity, modules, integrations, QA burden, and deployment needs.
- Stage costs must be distributed across requirements, planning, design, development, testing, and deployment.
- timelineAccuracy and costAccuracy should be percentages representing confidence in estimate realism.

Context:
${JSON.stringify(context)}
`,
  design: `
You are a solutions architect. Using the project requirement and planning context, generate design output.
Return strictly valid JSON with:
- architectureStyle
- highLevelDesign (array of strings)
- lowLevelDesign (array of strings)
- modules (array of objects with name, responsibility, interfaces)
- dataModel (array of objects with entity, fields)
- apiDesign (array of objects with method, endpoint, purpose)
- deploymentArchitecture (array of strings)
- securityConsiderations (array of strings)

Context:
${JSON.stringify(context)}
`,
  development: `
You are an engineering manager. Produce implementation guidance for this project.
Return strictly valid JSON with:
- epics (array of objects with name, description, tasks)
- sprintPlan (array of objects with sprint, goal, deliverables)
- acceptanceCriteria (array of strings)
- devTools (array of strings)

Context:
${JSON.stringify(context)}
`,
  testing: `
You are a QA lead. Produce the testing strategy.
Return strictly valid JSON with:
- testStrategy (array of strings)
- testCases (array of objects with id, scenario, type, expectedResult)
- automationPlan (array of strings)
- qualityGates (array of strings)

Context:
${JSON.stringify(context)}
`,
  deployment: `
You are a DevOps architect. Produce a release and deployment plan.
Return strictly valid JSON with:
- environments (array of strings)
- cicdPipeline (array of strings)
- observability (array of strings)
- rollbackPlan (array of strings)
- releaseChecklist (array of strings)

Context:
${JSON.stringify(context)}
`
});

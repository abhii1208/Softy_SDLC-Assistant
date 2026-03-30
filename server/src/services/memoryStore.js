import { randomUUID } from "crypto";
import bcrypt from "bcryptjs";
import { createFallbackOutputs } from "./fallbackData.js";

const now = () => new Date();
const createStageState = (content = {}, status = "not_started", progress = 0) => ({
  status,
  progress,
  content,
  notes: "",
  errorHistory: [],
  updatedAt: now()
});

const createDemoProject = (owner) => {
  const requirementText =
    "Build a SaaS platform for startups to submit software ideas and automatically generate SDLC artifacts with editable outputs, exports, and a clarification assistant.";
  const outputs = createFallbackOutputs(requirementText);

  return {
    _id: randomUUID(),
    owner,
    title: "Demo SaaS Delivery Planner",
    projectType: outputs.projectType,
    complexity: outputs.costEstimate.complexity,
    requirementText,
    uploadedFileName: "",
    requirementVersions: [{ text: requirementText, uploadedFileName: "", createdAt: now() }],
    summary: outputs.summary,
    tags: outputs.tags,
    stages: {
      requirements: createStageState(outputs.requirements, "completed", 100),
      planning: createStageState(outputs.planning, "in_progress", 30),
      design: createStageState(outputs.design, "not_started", 0),
      development: createStageState(outputs.development, "not_started", 0),
      testing: createStageState(outputs.testing, "not_started", 0),
      deployment: createStageState(outputs.deployment, "not_started", 0)
    },
    costEstimate: outputs.costEstimate,
    riskAnalysis: { risks: outputs.requirements.risks },
    chatHistory: [],
    aiProvider: "fallback",
    createdAt: now(),
    updatedAt: now()
  };
};

const hash = bcrypt.hashSync("password123", 10);

export const memoryStore = {
  users: [
    {
      _id: randomUUID(),
      name: "Demo User",
      email: "demo@sdlc.ai",
      password: hash,
      createdAt: now(),
      updatedAt: now()
    }
  ],
  projects: []
};

memoryStore.projects.push(createDemoProject(memoryStore.users[0]._id));

export const sanitizeUser = (user) => ({
  id: user._id,
  _id: user._id,
  name: user.name,
  email: user.email
});

export const findMemoryUserByEmail = (email) =>
  memoryStore.users.find((user) => user.email.toLowerCase() === String(email).toLowerCase());

export const findMemoryUserById = (id) => memoryStore.users.find((user) => user._id === id);

export const createMemoryUser = async ({ name, email, password }) => {
  const user = {
    _id: randomUUID(),
    name,
    email,
    password: await bcrypt.hash(password, 10),
    createdAt: now(),
    updatedAt: now()
  };
  memoryStore.users.push(user);
  return user;
};

export const matchMemoryPassword = (user, password) => bcrypt.compare(password, user.password);

export const listMemoryProjects = (owner) =>
  memoryStore.projects
    .filter((project) => project.owner === owner)
    .sort((a, b) => new Date(b.updatedAt) - new Date(a.updatedAt));

export const findMemoryProject = (id, owner) =>
  memoryStore.projects.find((project) => project._id === id && project.owner === owner);

export const saveMemoryProject = (project) => {
  project.updatedAt = now();
  const index = memoryStore.projects.findIndex((item) => item._id === project._id);
  if (index >= 0) {
    memoryStore.projects[index] = project;
  } else {
    memoryStore.projects.push(project);
  }
  return project;
};

export const createMemoryProject = (payload) => {
  const project = {
    _id: randomUUID(),
    owner: payload.owner,
    title: payload.title,
    projectType: "Pending Classification",
    complexity: "Medium",
    requirementText: payload.requirementText,
    uploadedFileName: payload.uploadedFileName || "",
    requirementVersions: payload.requirementVersions || [],
    summary: "",
    tags: [],
    stages: {
      requirements: createStageState(),
      planning: createStageState(),
      design: createStageState(),
      development: createStageState(),
      testing: createStageState(),
      deployment: createStageState()
    },
    costEstimate: {},
    riskAnalysis: {},
    chatHistory: [],
    aiProvider: "fallback",
    createdAt: now(),
    updatedAt: now()
  };

  memoryStore.projects.unshift(project);
  return project;
};

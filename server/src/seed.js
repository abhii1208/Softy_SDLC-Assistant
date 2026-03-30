import dotenv from "dotenv";
import { connectDB } from "./config/db.js";
import Project from "./models/Project.js";
import User from "./models/User.js";
import { createFallbackOutputs } from "./services/fallbackData.js";

dotenv.config();

const run = async () => {
  await connectDB();

  await User.deleteMany({ email: "demo@sdlc.ai" });
  const user = await User.create({
    name: "Demo User",
    email: "demo@sdlc.ai",
    password: "password123"
  });

  const sampleRequirements = `Build a SaaS platform for startups to submit software ideas and automatically generate SDLC artifacts. The system should support requirement analysis, cost estimation, system design, testing strategy, and deployment guidance. Provide role-based access for founders and delivery managers, downloadable reports, and a chat assistant for clarifications.`;

  const outputs = createFallbackOutputs(sampleRequirements);

  await Project.create({
    owner: user._id,
    title: "Demo SaaS Delivery Planner",
    requirementText: sampleRequirements,
    requirementVersions: [{ text: sampleRequirements }],
    projectType: outputs.projectType,
    complexity: outputs.costEstimate.complexity,
    summary: outputs.summary,
    tags: outputs.tags,
    stages: {
      requirements: { status: "completed", content: outputs.requirements },
      planning: { status: "completed", content: outputs.planning },
      design: { status: "completed", content: outputs.design },
      development: { status: "completed", content: outputs.development },
      testing: { status: "completed", content: outputs.testing },
      deployment: { status: "completed", content: outputs.deployment }
    },
    costEstimate: outputs.costEstimate,
    riskAnalysis: { risks: outputs.requirements.risks }
  });

  console.log("Seeded demo user: demo@sdlc.ai / password123");
  process.exit(0);
};

run().catch((error) => {
  console.error(error);
  process.exit(1);
});

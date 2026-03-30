import Project from "../models/Project.js";
import { dbConnected } from "../config/db.js";
import { generateAllArtifacts, generateStageArtifact } from "../services/aiOrchestrator.js";
import { extractTextFromFile } from "../services/fileParser.js";
import {
  createMemoryProject,
  findMemoryProject,
  saveMemoryProject
} from "../services/memoryStore.js";

const findProject = async (projectId, ownerId) => {
  return dbConnected
    ? Project.findOne({ _id: projectId, owner: ownerId })
    : findMemoryProject(projectId, ownerId);
};

export const analyzeRequirements = async (req, res, next) => {
  try {
    const uploadedText = await extractTextFromFile(req.file);
    const requirementText = [
      req.body.clientName ? `Client: ${req.body.clientName}` : "",
      req.body.domain ? `Domain: ${req.body.domain}` : "",
      req.body.requirements ? `Core Requirements:\n${req.body.requirements}` : "",
      req.body.expectations ? `Business Expectations:\n${req.body.expectations}` : "",
      req.body.constraints ? `Constraints:\n${req.body.constraints}` : "",
      req.body.successMetrics ? `Success Metrics:\n${req.body.successMetrics}` : "",
      uploadedText ? `Uploaded Brief:\n${uploadedText}` : ""
    ]
      .filter(Boolean)
      .join("\n\n");
    const title = req.body.title || "Untitled SDLC Project";
    const ownerId = req.user._id || req.user.id;

    const project = dbConnected
      ? await Project.create({
          owner: ownerId,
          title,
          requirementText,
          uploadedFileName: req.file?.originalname,
          requirementVersions: [
            {
              text: requirementText,
              uploadedFileName: req.file?.originalname
            }
          ]
        })
      : createMemoryProject({
          owner: ownerId,
          title,
          requirementText,
          uploadedFileName: req.file?.originalname,
          requirementVersions: [
            {
              text: requirementText,
              uploadedFileName: req.file?.originalname,
              createdAt: new Date()
            }
          ]
        });

    const { project: enrichedProject, outputs } = await generateAllArtifacts(project);
    if (dbConnected) {
      await enrichedProject.save();
    } else {
      saveMemoryProject(enrichedProject);
    }

    res.status(201).json({
      project: enrichedProject,
      outputs
    });
  } catch (error) {
    next(error);
  }
};

export const generatePlan = async (req, res, next) => {
  try {
    const project = await findProject(req.body.projectId, req.user._id || req.user.id);
    if (!project) {
      const error = new Error("Project not found");
      error.statusCode = 404;
      throw error;
    }

    const { project: updatedProject, output } = await generateStageArtifact(project, "planning");
    if (dbConnected) {
      await updatedProject.save();
    } else {
      saveMemoryProject(updatedProject);
    }
    res.json({ project: updatedProject, planning: output });
  } catch (error) {
    next(error);
  }
};

export const generateDesign = async (req, res, next) => {
  try {
    const project = await findProject(req.body.projectId, req.user._id || req.user.id);
    if (!project) {
      const error = new Error("Project not found");
      error.statusCode = 404;
      throw error;
    }

    const { project: updatedProject, output } = await generateStageArtifact(project, "design");
    if (dbConnected) {
      await updatedProject.save();
    } else {
      saveMemoryProject(updatedProject);
    }
    res.json({ project: updatedProject, design: output });
  } catch (error) {
    next(error);
  }
};

export const estimateCost = async (req, res, next) => {
  try {
    const project = await findProject(req.body.projectId, req.user._id || req.user.id);
    if (!project) {
      const error = new Error("Project not found");
      error.statusCode = 404;
      throw error;
    }

    const { project: updatedProject } = await generateStageArtifact(project, "planning");
    if (dbConnected) {
      await updatedProject.save();
    } else {
      saveMemoryProject(updatedProject);
    }
    res.json({ costEstimate: updatedProject.costEstimate, project: updatedProject });
  } catch (error) {
    next(error);
  }
};

export const projectChat = async (req, res, next) => {
  try {
    const project = await findProject(req.params.id, req.user._id || req.user.id);
    if (!project) {
      const error = new Error("Project not found");
      error.statusCode = 404;
      throw error;
    }

    const userMessage = req.body.message;
    const response = `Based on the current ${project.projectType} plan, the next clarification to focus on is: ${project.stages.requirements.content?.missingRequirements?.[0] || "define user roles and release success metrics."}`;

    project.chatHistory.push(
      { role: "user", content: userMessage },
      { role: "assistant", content: response }
    );

    if (dbConnected) {
      await project.save();
    } else {
      saveMemoryProject(project);
    }

    res.json({
      reply: response,
      chatHistory: project.chatHistory
    });
  } catch (error) {
    next(error);
  }
};

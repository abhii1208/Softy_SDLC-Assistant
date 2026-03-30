import mongoose from "mongoose";

const stageSchema = new mongoose.Schema(
  {
    status: {
      type: String,
      default: "not_started"
    },
    progress: {
      type: Number,
      default: 0
    },
    content: {
      type: mongoose.Schema.Types.Mixed,
      default: {}
    },
    notes: {
      type: String,
      default: ""
    },
    errorHistory: {
      type: [
        new mongoose.Schema(
          {
            title: String,
            detail: String,
            severity: {
              type: String,
              default: "medium"
            },
            createdAt: {
              type: Date,
              default: Date.now
            }
          },
          { _id: false }
        )
      ],
      default: []
    },
    updatedAt: {
      type: Date,
      default: Date.now
    }
  },
  { _id: false }
);

const requirementVersionSchema = new mongoose.Schema(
  {
    text: String,
    uploadedFileName: String,
    createdAt: {
      type: Date,
      default: Date.now
    }
  },
  { _id: false }
);

const chatMessageSchema = new mongoose.Schema(
  {
    role: String,
    content: String,
    createdAt: {
      type: Date,
      default: Date.now
    }
  },
  { _id: false }
);

const projectSchema = new mongoose.Schema(
  {
    owner: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User"
    },
    title: {
      type: String,
      required: true
    },
    projectType: {
      type: String,
      default: "Pending Classification"
    },
    complexity: {
      type: String,
      default: "Medium"
    },
    requirementText: {
      type: String,
      required: true
    },
    uploadedFileName: String,
    requirementVersions: {
      type: [requirementVersionSchema],
      default: []
    },
    summary: String,
    tags: {
      type: [String],
      default: []
    },
    stages: {
      requirements: { type: stageSchema, default: () => ({}) },
      planning: { type: stageSchema, default: () => ({}) },
      design: { type: stageSchema, default: () => ({}) },
      development: { type: stageSchema, default: () => ({}) },
      testing: { type: stageSchema, default: () => ({}) },
      deployment: { type: stageSchema, default: () => ({}) }
    },
    costEstimate: {
      type: mongoose.Schema.Types.Mixed,
      default: {}
    },
    riskAnalysis: {
      type: mongoose.Schema.Types.Mixed,
      default: {}
    },
    chatHistory: {
      type: [chatMessageSchema],
      default: []
    },
    aiProvider: {
      type: String,
      default: "fallback"
    }
  },
  { timestamps: true }
);

export default mongoose.model("Project", projectSchema);

import { createContext, useContext, useMemo, useState } from "react";
import { apiRequest } from "../api/apiClient";
import { useAuth } from "./AuthContext";

const ProjectContext = createContext(null);

const initialDraft = {
  title: "",
  clientName: "",
  domain: "",
  requirements: "",
  expectations: "",
  constraints: "",
  successMetrics: ""
};

export const ProjectProvider = ({ children }) => {
  const { token } = useAuth();
  const [projects, setProjects] = useState([]);
  const [selectedProject, setSelectedProject] = useState(null);
  const [draftProject, setDraftProject] = useState(initialDraft);
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  const fetchProjects = async () => {
    if (!token) {
      return;
    }

    setLoading(true);
    setError("");
    try {
      const data = await apiRequest({ path: "/projects", token });
      setProjects(data);
      if (!selectedProject && data.length > 0) {
        setSelectedProject(data[0]);
      }
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const refreshProject = async (projectId) => {
    const project = await apiRequest({ path: `/project/${projectId}`, token });
    setSelectedProject(project);
    setProjects((current) =>
      current.map((item) => (item._id === project._id ? project : item))
    );
    return project;
  };

  const analyzeRequirements = async ({
    title,
    requirements,
    expectations,
    constraints,
    successMetrics,
    clientName,
    domain,
    document
  }) => {
    const formData = new FormData();
    formData.append("title", title);
    formData.append("requirements", requirements);
    formData.append("expectations", expectations);
    formData.append("constraints", constraints);
    formData.append("successMetrics", successMetrics);
    formData.append("clientName", clientName);
    formData.append("domain", domain);
    if (document) {
      formData.append("document", document);
    }

    setSaving(true);
    setError("");
    try {
      const data = await apiRequest({
        path: "/analyze-requirements",
        method: "POST",
        token,
        body: formData,
        isFormData: true
      });
      setSelectedProject(data.project);
      setProjects((current) => [data.project, ...current]);
      setDraftProject(initialDraft);
      return data.project;
    } catch (err) {
      setError(err.message);
      throw err;
    } finally {
      setSaving(false);
    }
  };

  const generateStage = async (path) => {
    if (!selectedProject?._id) {
      return null;
    }

    setSaving(true);
    try {
      const data = await apiRequest({
        path,
        method: "POST",
        token,
        body: { projectId: selectedProject._id }
      });
      setSelectedProject(data.project);
      setProjects((current) =>
        current.map((item) => (item._id === data.project._id ? data.project : item))
      );
      return data.project;
    } finally {
      setSaving(false);
    }
  };

  const saveStage = async (stage, content) => {
    if (!selectedProject?._id) {
      return;
    }

    setSaving(true);
    try {
      const project = await apiRequest({
        path: `/project/${selectedProject._id}/stage`,
        method: "PUT",
        token,
        body: { stage, content }
      });
      setSelectedProject(project);
      setProjects((current) =>
        current.map((item) => (item._id === project._id ? project : item))
      );
    } finally {
      setSaving(false);
    }
  };

  const updateStageProgress = async ({ stage, status, progress, notes }) => {
    if (!selectedProject?._id) {
      return;
    }

    setSaving(true);
    try {
      const project = await apiRequest({
        path: `/project/${selectedProject._id}/stage`,
        method: "PUT",
        token,
        body: { stage, status, progress, notes }
      });
      setSelectedProject(project);
      setProjects((current) =>
        current.map((item) => (item._id === project._id ? project : item))
      );
    } finally {
      setSaving(false);
    }
  };

  const addStageError = async ({ stage, title, detail, severity }) => {
    if (!selectedProject?._id) {
      return;
    }

    setSaving(true);
    try {
      const project = await apiRequest({
        path: `/project/${selectedProject._id}/stage-error`,
        method: "POST",
        token,
        body: { stage, title, detail, severity }
      });
      setSelectedProject(project);
      setProjects((current) =>
        current.map((item) => (item._id === project._id ? project : item))
      );
    } finally {
      setSaving(false);
    }
  };

  const exportDocument = async (type) => {
    if (!selectedProject?._id) {
      return;
    }

    const blob = await apiRequest({
      path: `/project/${selectedProject._id}/export/${type}`,
      token,
      responseType: "blob"
    });

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `${selectedProject.title}-${type}.pdf`;
    link.click();
    URL.revokeObjectURL(url);
  };

  const sendChat = async (message) => {
    if (!selectedProject?._id) {
      return null;
    }

    setSaving(true);
    try {
      const data = await apiRequest({
        path: `/project/${selectedProject._id}/chat`,
        method: "POST",
        token,
        body: { message }
      });
      await refreshProject(selectedProject._id);
      return data.reply;
    } finally {
      setSaving(false);
    }
  };

  const value = useMemo(
    () => ({
      projects,
      selectedProject,
      setSelectedProject,
      draftProject,
      setDraftProject,
      loading,
      saving,
      error,
      startNewProject: () => {
        setSelectedProject(null);
        setDraftProject(initialDraft);
      },
      fetchProjects,
      refreshProject,
      analyzeRequirements,
      generatePlan: () => generateStage("/generate-plan"),
      generateDesign: () => generateStage("/generate-design"),
      estimateCost: () => generateStage("/estimate-cost"),
      saveStage,
      updateStageProgress,
      addStageError,
      exportDocument,
      sendChat
    }),
    [projects, selectedProject, draftProject, loading, saving, error]
  );

  return <ProjectContext.Provider value={value}>{children}</ProjectContext.Provider>;
};

export const useProjects = () => useContext(ProjectContext);

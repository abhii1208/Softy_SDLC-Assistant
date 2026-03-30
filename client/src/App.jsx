import { Navigate, Route, Routes } from "react-router-dom";
import { AuthProvider, useAuth } from "./contexts/AuthContext";
import { ProjectProvider } from "./contexts/ProjectContext";
import DashboardLayout from "./layouts/DashboardLayout";
import AuthPage from "./pages/AuthPage";
import DashboardHome from "./pages/DashboardHome";
import RequirementsPage from "./pages/RequirementsPage";
import PlanningPage from "./pages/PlanningPage";
import DesignPage from "./pages/DesignPage";
import DevelopmentPage from "./pages/DevelopmentPage";
import TestingPage from "./pages/TestingPage";
import DeploymentPage from "./pages/DeploymentPage";

const ProtectedRoutes = () => {
  const { isAuthenticated } = useAuth();

  if (!isAuthenticated) {
    return <Navigate to="/" replace />;
  }

  return (
    <ProjectProvider>
      <Routes>
        <Route path="/app" element={<DashboardLayout />}>
          <Route index element={<DashboardHome />} />
          <Route path="requirements" element={<RequirementsPage />} />
          <Route path="planning" element={<PlanningPage />} />
          <Route path="design" element={<DesignPage />} />
          <Route path="development" element={<DevelopmentPage />} />
          <Route path="testing" element={<TestingPage />} />
          <Route path="deployment" element={<DeploymentPage />} />
        </Route>
      </Routes>
    </ProjectProvider>
  );
};

const App = () => {
  return (
    <AuthProvider>
      <Routes>
        <Route path="/" element={<AuthPage />} />
        <Route path="/*" element={<ProtectedRoutes />} />
      </Routes>
    </AuthProvider>
  );
};

export default App;

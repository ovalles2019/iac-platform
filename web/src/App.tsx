import { Route, Routes } from "react-router-dom";
import { Sidebar } from "./components/Sidebar";
import { DashboardPage } from "./pages/DashboardPage";
import { DeploymentsPage } from "./pages/DeploymentsPage";
import { DocsPage } from "./pages/DocsPage";
import { EnvironmentsPage } from "./pages/EnvironmentsPage";
import { InfrastructurePage } from "./pages/InfrastructurePage";

export default function App() {
  return (
    <div className="min-h-screen bg-canvas">
      <Sidebar />

      <main className="ml-64 min-h-screen">
        <div className="pointer-events-none fixed inset-0 ml-64 overflow-hidden">
          <div className="absolute -right-32 -top-32 h-96 w-96 rounded-full bg-accent-wash/40 blur-3xl" />
          <div className="absolute bottom-0 left-1/4 h-80 w-80 rounded-full bg-sage-wash/50 blur-3xl" />
        </div>

        <div className="relative mx-auto max-w-7xl px-8 py-10 lg:px-12 lg:py-12">
          <Routes>
            <Route path="/" element={<DashboardPage />} />
            <Route path="/environments" element={<EnvironmentsPage />} />
            <Route path="/infrastructure" element={<InfrastructurePage />} />
            <Route path="/deployments" element={<DeploymentsPage />} />
            <Route path="/docs" element={<DocsPage />} />
          </Routes>
        </div>
      </main>
    </div>
  );
}

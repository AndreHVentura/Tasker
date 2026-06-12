import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";

// Context Providers
import { ProjectProvider } from "./contexts/ProjectContext";
import { ProcessProvider } from "./contexts/ProcessContext";

// Pages
import Index from "./pages/Index";
import Projects from "./pages/Projects";
import ProjectDetail from "./pages/ProjectDetail";
import ProjectForm from "./pages/ProjectForm";
import ProjectEdit from "./pages/ProjectEdit";
import Processes from "./pages/Processes";
import ProcessDetail from "./pages/ProcessDetail";
import Documentation from "./pages/Documentation";
import DocumentationDetail from "./pages/DocumentationDetail";
import Reports from "./pages/Reports";
import Settings from "./pages/Settings";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <ProjectProvider>      {/* <-- ADICIONADO: Provider de Projetos */}
        <ProcessProvider>    {/* <-- ADICIONADO: Provider de Processos */}
          <Toaster />
          <Sonner />
          <BrowserRouter>
            <Routes>
              <Route path="/" element={<Index />} />
              <Route path="/projects" element={<Projects />} />
              <Route path="/projects/:id" element={<ProjectDetail />} />
              <Route path="/projects/new" element={<ProjectForm />} />
              <Route path="/projects/:id/edit" element={<ProjectEdit />} />
              <Route path="/processes" element={<Processes />} />
              <Route path="/processes/:id" element={<ProcessDetail />} />
              <Route path="/documentation" element={<Documentation />} />
              <Route path="/documentation/:id" element={<DocumentationDetail />} />
              <Route path="/reports" element={<Reports />} />
              <Route path="/settings" element={<Settings />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </BrowserRouter>
        </ProcessProvider>
      </ProjectProvider>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;

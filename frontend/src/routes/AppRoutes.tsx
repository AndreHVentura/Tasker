import { Route, Routes } from "react-router-dom";
import Login from "@/pages/Auth/Login";
import RoleHome from "@/pages/RoleHome";
import NewTicket from "@/pages/Tickets/NewTicket";
import TicketSearch from "@/pages/Tickets/TicketSearch";
import TicketLibrary from "@/pages/Tickets/TicketLibrary";
import TicketHistory from "@/pages/Tickets/TicketHistory";
import TechnicianDashboard from "@/pages/Technician/TechnicianDashboard";
import TechnicianTickets from "@/pages/Technician/TechnicianTickets";
import TechnicianTasks from "@/pages/Technician/TechnicianTasks";
import TechnicianManuals from "@/pages/Technician/TechnicianManuals";
import TechnicianReports from "@/pages/Technician/TechnicianReports";
import TechnicianNewTicket from "@/pages/Technician/TechnicianNewTicket";
import DevelopmentDashboard from "@/pages/Development/DevelopmentDashboard";
import DevelopmentProjects from "@/pages/Development/DevelopmentProjects";
import DevelopmentProjectDetail from "@/pages/Development/DevelopmentProjectDetail";
import DevelopmentProjectForm from "@/pages/Development/DevelopmentProjectForm";
import DevelopmentProcesses from "@/pages/Development/DevelopmentProcesses";
import DevelopmentProcessDetail from "@/pages/Development/DevelopmentProcessDetail";
import DevelopmentDocumentation from "@/pages/Development/DevelopmentDocumentation";
import DevelopmentDocumentationDetail from "@/pages/Development/DevelopmentDocumentationDetail";
import DevelopmentReports from "@/pages/Development/DevelopmentReports";
import ManagerDashboard from "@/pages/Manager/ManagerDashboard";
import ManagerUsers from "@/pages/Manager/ManagerUsers";
import ManagerReports from "@/pages/Manager/ManagerReports";
import NotFound from "@/pages/NotFound";
import { PrivateRoute } from "./PrivateRoute";

export function AppRoutes() {
  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route element={<PrivateRoute />}>
        <Route path="/" element={<RoleHome />} />
        <Route path="/tickets/new" element={<NewTicket />} />
        <Route path="/tickets/search" element={<TicketSearch />} />
        <Route path="/library" element={<TicketLibrary />} />
        <Route path="/history" element={<TicketHistory />} />
        <Route path="/technician" element={<TechnicianDashboard />} />
        <Route path="/technician/new-ticket" element={<TechnicianNewTicket />} />
        <Route path="/technician/tickets" element={<TechnicianTickets />} />
        <Route path="/technician/tasks" element={<TechnicianTasks />} />
        <Route path="/technician/manuals" element={<TechnicianManuals />} />
        <Route path="/technician/reports" element={<TechnicianReports />} />
        <Route path="/development" element={<DevelopmentDashboard />} />
        <Route path="/development/projects" element={<DevelopmentProjects />} />
        <Route path="/development/projects/new" element={<DevelopmentProjectForm />} />
        <Route path="/development/projects/:projectId" element={<DevelopmentProjectDetail />} />
        <Route path="/development/processes" element={<DevelopmentProcesses />} />
        <Route path="/development/processes/:processId" element={<DevelopmentProcessDetail />} />
        <Route path="/development/documentation" element={<DevelopmentDocumentation />} />
        <Route path="/development/documentation/:docId" element={<DevelopmentDocumentationDetail />} />
        <Route path="/development/reports" element={<DevelopmentReports />} />
        <Route path="/manager" element={<ManagerDashboard />} />
        <Route path="/manager/users" element={<ManagerUsers />} />
        <Route path="/manager/reports" element={<ManagerReports />} />
      </Route>
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}

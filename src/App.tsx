import React, { Suspense, useEffect } from "react";
import { BrowserRouter, Navigate, Route, Routes, useLocation, useParams } from "react-router-dom";
import PageLoader from "./components/PageLoader";
import { Toaster as Notices } from "./components/ui/sonner";
import { Toaster } from "./components/ui/toaster";
import RequireAuth from "./components/RequireAuth";
import { AuthProvider } from "./contexts/AuthContext";
import { NavigationProvider } from "./contexts/NavigationContext";
import { NotificationProvider } from "./contexts/NotificationContext";
import { UserProvider } from "./contexts/UserContext";
import DemoBar from "./demo/DemoBar";
import PrivateLayout from "./layouts/PrivateLayout";
import StaffHomeRedirect from "./layouts/staff/StaffHomeRedirect";
import StaffLayout from "./layouts/staff/StaffLayout";
import StaffRoleGuard from "./layouts/staff/StaffRoleGuard";
import { MAIN_SITE } from "./lib/site";
import { PortalProvider } from "./pages/portal/PortalContext";

const Auth = React.lazy(() => import('./pages/auth/Auth'));
const NotFound = React.lazy(() => import('./pages/NotFound'));
const TeamPortfoliosAdmin = React.lazy(() => import('./pages/dashboard/admin/TeamPortfoliosAdmin'));
const Dashboard = React.lazy(() => import('./pages/dashboard/Dashboard'));
const DashboardCEO = React.lazy(() => import('./pages/dashboard/ceo/DashboardCEO'));
const DashboardProfile = React.lazy(() => import('./pages/dashboard/user/DashboardProfile'));
const DashboardUsers = React.lazy(() => import('./pages/dashboard/user/DashboardUsers'));
const DashboardDepartments = React.lazy(() => import('./pages/dashboard/shared/DashboardDepartments'));
const DashboardFinance = React.lazy(() => import('./pages/dashboard/finance/DashboardFinance'));
const DashboardAnalytics = React.lazy(() => import('./pages/dashboard/shared/DashboardAnalytics'));
const DashboardProjects = React.lazy(() => import('./pages/dashboard/shared/DashboardProjects'));
const DashboardInternships = React.lazy(() => import('./pages/dashboard/intern/DashboardInternships'));
const DashboardResearch = React.lazy(() => import('./pages/dashboard/research/DashboardResearch'));
const DashboardAuditLogs = React.lazy(() => import('./pages/dashboard/shared/DashboardAuditLogs'));
const DashboardDocuments = React.lazy(() => import('./pages/dashboard/shared/DashboardDocuments'));
const DashboardSettings = React.lazy(() => import('./pages/dashboard/user/DashboardSettings'));
const DashboardHR = React.lazy(() => import('./pages/dashboard/hr/DashboardHR'));
const DashboardHOD = React.lazy(() => import('./pages/dashboard/hod/DashboardHOD'));
const DashboardEmployee = React.lazy(() => import('./pages/dashboard/employee/DashboardEmployee'));
const DashboardFaculty = React.lazy(() => import('./pages/dashboard/faculty/DashboardFaculty'));
const DashboardClient = React.lazy(() => import('./pages/dashboard/client/DashboardClient'));
const DashboardStudent = React.lazy(() => import('./pages/dashboard/student/DashboardStudent'));
const DashboardIntern = React.lazy(() => import('./pages/dashboard/intern/DashboardIntern'));
const DashboardResearchCollaborator = React.lazy(() => import('./pages/dashboard/research/DashboardResearchCollaborator'));
const DashboardAuditor = React.lazy(() => import('./pages/dashboard/auditor/DashboardAuditor'));
const DashboardChat = React.lazy(() => import('./pages/dashboard/shared/DashboardChat'));
const DashboardMessages = React.lazy(() => import('./pages/dashboard/shared/DashboardMessages'));
const DashboardNotifications = React.lazy(() => import('./pages/dashboard/shared/DashboardNotifications'));
const DashboardCollaboration = React.lazy(() => import('./pages/dashboard/shared/DashboardCollaboration'));
const DashboardSubmittedProjects = React.lazy(() => import('./pages/dashboard/shared/DashboardSubmittedProjects'));
const DashboardHREmployees = React.lazy(() => import('./pages/dashboard/hr/DashboardHREmployees'));
const DashboardHRPayroll = React.lazy(() => import('./pages/dashboard/hr/DashboardHRPayroll'));
const DashboardHRDocuments = React.lazy(() => import('./pages/dashboard/hr/DashboardHRDocuments'));
const DashboardHRLeave = React.lazy(() => import('./pages/dashboard/hr/DashboardHRLeave'));
const DashboardHRAddEmployee = React.lazy(() => import('./pages/dashboard/hr/DashboardHRAddEmployee'));
const DashboardHODStaff = React.lazy(() => import('./pages/dashboard/hod/DashboardHODStaff'));
const DashboardHODInterns = React.lazy(() => import('./pages/dashboard/hod/DashboardHODInterns'));
const DashboardHODPerformance = React.lazy(() => import('./pages/dashboard/hod/DashboardHODPerformance'));
const DashboardEmployeeTasks = React.lazy(() => import('./pages/dashboard/employee/DashboardEmployeeTasks'));
const DashboardEmployeePerformance = React.lazy(() => import('./pages/dashboard/employee/DashboardEmployeePerformance'));
const DashboardClientProjects = React.lazy(() => import('./pages/dashboard/client/DashboardClientProjects'));
const DashboardClientDocuments = React.lazy(() => import('./pages/dashboard/client/DashboardClientDocuments'));
const DashboardClientBilling = React.lazy(() => import('./pages/dashboard/client/DashboardClientBilling'));
const DashboardClientMeetings = React.lazy(() => import('./pages/dashboard/client/DashboardClientMeetings'));
const DashboardClientSettings = React.lazy(() => import('./pages/dashboard/client/DashboardClientSettings'));
const DashboardStudentCourses = React.lazy(() => import('./pages/dashboard/student/DashboardStudentCourses'));
const DashboardStudentAssignments = React.lazy(() => import('./pages/dashboard/student/DashboardStudentAssignments'));
const DashboardStudentSchedule = React.lazy(() => import('./pages/dashboard/student/DashboardStudentSchedule'));
const DashboardStudentResources = React.lazy(() => import('./pages/dashboard/student/DashboardStudentResources'));
const DashboardStudentProgress = React.lazy(() => import('./pages/dashboard/student/DashboardStudentProgress'));
const DashboardStudentProjects = React.lazy(() => import('./pages/dashboard/student/DashboardStudentProjects'));
const DashboardInternCertifications = React.lazy(() => import('./pages/dashboard/intern/DashboardInternCertifications'));
const DashboardStudentGrades = React.lazy(() => import('./pages/dashboard/student/DashboardStudentGrades'));
const DashboardHODBudget = React.lazy(() => import('./pages/dashboard/hod/DashboardHODBudget'));
const DashboardHODProjects = React.lazy(() => import('./pages/dashboard/hod/DashboardHODProjects'));
const DashboardHODAddStaff = React.lazy(() => import('./pages/dashboard/hod/DashboardHODAddStaff'));
const DashboardEmployeeDocuments = React.lazy(() => import('./pages/dashboard/employee/DashboardEmployeeDocuments'));
const DashboardEmployeeLeave = React.lazy(() => import('./pages/dashboard/employee/DashboardEmployeeLeave'));
const DashboardEmployeeSupport = React.lazy(() => import('./pages/dashboard/employee/DashboardEmployeeSupport'));
const DashboardAuditorFinance = React.lazy(() => import('./pages/dashboard/auditor/DashboardAuditorFinance'));
const DashboardAuditorHR = React.lazy(() => import('./pages/dashboard/auditor/DashboardAuditorHR'));
const DashboardAuditorSecurity = React.lazy(() => import('./pages/dashboard/auditor/DashboardAuditorSecurity'));
const DashboardAuditorReports = React.lazy(() => import('./pages/dashboard/auditor/DashboardAuditorReports'));
const DashboardAuditorCompliance = React.lazy(() => import('./pages/dashboard/auditor/DashboardAuditorCompliance'));
const DashboardContentManager = React.lazy(() => import('./pages/dashboard/content-manager/DashboardContentManager'));
const DashboardContentManagerPages = React.lazy(() => import('./pages/dashboard/content-manager/DashboardContentManagerPages'));
const DashboardContentManagerPortfolio = React.lazy(() => import('./pages/dashboard/content-manager/DashboardContentManagerPortfolio'));
const DashboardContentManagerProjects = React.lazy(() => import('./pages/dashboard/content-manager/DashboardContentManagerProjects'));
const DashboardContentManagerArcadeum = React.lazy(() => import('./pages/dashboard/content-manager/DashboardContentManagerArcadeum'));
const DashboardContentManagerMedia = React.lazy(() => import('./pages/dashboard/content-manager/DashboardContentManagerMedia'));
const DashboardContentManagerSettings = React.lazy(() => import('./pages/dashboard/content-manager/DashboardContentManagerSettings'));
const DashboardFinanceManager = React.lazy(() => import('./pages/dashboard/finance/DashboardFinanceManager'));
const DashboardFinanceManagerFeatures = React.lazy(() => import('./pages/dashboard/finance/DashboardFinanceManagerFeatures'));
const DashboardFinanceManagerCollaboration = React.lazy(() => import('./pages/dashboard/finance/DashboardFinanceManagerCollaboration'));
const DashboardFinanceManagerSalaries = React.lazy(() => import('./pages/dashboard/finance/DashboardFinanceManagerSalaries'));
const DashboardFinanceManagerInvestment = React.lazy(() => import('./pages/dashboard/finance/DashboardFinanceManagerInvestment'));
const DashboardFinanceManagerReports = React.lazy(() => import('./pages/dashboard/finance/DashboardFinanceManagerReports'));
const DashboardFinanceManagerSettings = React.lazy(() => import('./pages/dashboard/finance/DashboardFinanceManagerSettings'));
const DashboardHRAnalytics = React.lazy(() => import('./pages/dashboard/hr/DashboardHRAnalytics'));
const DashboardHRInternships = React.lazy(() => import('./pages/dashboard/hr/DashboardHRInternships'));
const DashboardStrategicKPIs = React.lazy(() => import('./pages/dashboard/research/StrategicKPIs'));
const DashboardHackathon = React.lazy(() => import('./pages/dashboard/shared/Hackathon'));
const DashboardHackathonVerify = React.lazy(() => import('./pages/dashboard/hackathon/Verify'));
const DashboardHackathonEnroll = React.lazy(() => import('./pages/dashboard/hackathon/Enroll'));
const DashboardCalendar = React.lazy(() => import('./pages/dashboard/shared/DashboardCalendar'));
const PortalLayout = React.lazy(() => import('./pages/portal/PortalLayout'));
const PortalDashboard = React.lazy(() => import('./pages/portal/PortalDashboard'));
const UniversityModule = React.lazy(() => import('./pages/portal/university/UniversityModule'));
const InternshipModule = React.lazy(() => import('./pages/portal/internship/InternshipModule'));
const HackathonModule = React.lazy(() => import('./pages/portal/hackathon/HackathonModule'));
const ProjectsWorkspace = React.lazy(() => import('./pages/portal/shared/ProjectsWorkspace'));
const CertificatesLibrary = React.lazy(() => import('./pages/portal/shared/CertificatesLibrary'));
const DocumentsLibrary = React.lazy(() => import('./pages/portal/shared/DocumentsLibrary'));
const PortalCalendar = React.lazy(() => import('./pages/portal/shared/PortalCalendar'));
const PortalNotifications = React.lazy(() => import('./pages/portal/shared/PortalNotifications'));
const PortalMessages = React.lazy(() => import('./pages/portal/shared/PortalMessages'));
const PortalSearch = React.lazy(() => import('./pages/portal/shared/PortalSearch'));
const PortalProfile = React.lazy(() => import('./pages/portal/shared/PortalProfile'));
const PortalSettings = React.lazy(() => import('./pages/portal/shared/PortalSettings'));
const ResearchUpload = React.lazy(() => import('./pages/dashboard/research/ResearchUpload'));

/** Pages that live on the public website, not here. */
const MAIN_SITE_PATHS = ["terms", "privacy", "cookies", "support", "contact", "payment", "blacklink", "team", "people", "verify"];

const ToMainSite = () => {
  const { pathname, search, hash } = useLocation();
  useEffect(() => {
    window.location.replace(`${MAIN_SITE}${pathname}${search}${hash}`);
  }, [pathname, search, hash]);
  return <PageLoader />;
};

/** Old website addresses: /dashboard/ceo/users -> /ceo/users */
const LegacyDashboard = () => {
  const rest = useParams()["*"] ?? "";
  const { search, hash } = useLocation();
  return <Navigate to={`/${rest}${search}${hash}`} replace />;
};

const App = () => (
  <BrowserRouter>
    <AuthProvider>
      <NavigationProvider>
        <UserProvider>
          <NotificationProvider>
            <Suspense fallback={<PageLoader />}>
              <Routes>
                <Route path="/auth" element={<Auth />} />
                <Route path="/login" element={<Navigate to="/auth?mode=login" replace />} />
                <Route path="/signup" element={<Navigate to="/auth?mode=signup" replace />} />
                <Route path="/dashboard/*" element={<LegacyDashboard />} />
                {MAIN_SITE_PATHS.map((p) => (
                  <Route key={p} path={`/${p}/*`} element={<ToMainSite />} />
                ))}

            {/* Private Routes */}
                  <Route path="/" element={<PrivateLayout />}>
                    <Route index element={<Dashboard />} />
                    <Route path="profile" element={<DashboardProfile />} />
                    <Route path="content-manager" element={<DashboardContentManager />} />
                    <Route path="content-manager/pages" element={<DashboardContentManagerPages />} />
                    <Route path="content-manager/portfolio" element={<DashboardContentManagerPortfolio />} />
                    <Route path="content-manager/projects" element={<DashboardContentManagerProjects />} />
                    <Route path="content-manager/arcadeum" element={<DashboardContentManagerArcadeum />} />
                    <Route path="content-manager/media" element={<DashboardContentManagerMedia />} />
                    <Route path="content-manager/settings" element={<DashboardContentManagerSettings />} />
                    <Route path="finance-manager" element={<DashboardFinanceManager />} />
                    <Route path="finance-manager/features" element={<DashboardFinanceManagerFeatures />} />
                    <Route path="finance-manager/collaboration" element={<DashboardFinanceManagerCollaboration />} />
                    <Route path="finance-manager/salaries" element={<DashboardFinanceManagerSalaries />} />
                    <Route path="finance-manager/investment" element={<DashboardFinanceManagerInvestment />} />
                    <Route path="finance-manager/reports" element={<DashboardFinanceManagerReports />} />
                    <Route path="finance-manager/settings" element={<DashboardFinanceManagerSettings />} />

                    <Route path="users" element={<DashboardUsers />} />
                    <Route path="departments" element={<DashboardDepartments />} />
                    <Route path="finance" element={<DashboardFinance />} />
                    <Route path="analytics" element={<DashboardAnalytics />} />
                    <Route path="projects" element={<DashboardProjects />} />
                    <Route path="internships" element={<DashboardInternships />} />
                    <Route path="research" element={<DashboardResearch />} />
                    <Route path="audit" element={<DashboardAuditLogs />} />
                    <Route path="settings" element={<DashboardSettings />} />
                    <Route path="calendar" element={<DashboardCalendar />} />
                    {/* CEO / HR / HOD consoles live in their own role-scoped trees below */}

                    <Route path="employee" element={<DashboardEmployee />} />
                    <Route path="faculty" element={<DashboardFaculty />} />
                    <Route path="employee/tasks" element={<DashboardEmployeeTasks />} />
                    <Route path="employee/performance" element={<DashboardEmployeePerformance />} />
                    <Route path="employee/documents" element={<DashboardEmployeeDocuments />} />
                    <Route path="employee/leave" element={<DashboardEmployeeLeave />} />
                    <Route path="employee/support" element={<DashboardEmployeeSupport />} />
                    <Route path="employee/research" element={<DashboardResearch />} />
                    <Route path="client" element={<DashboardClient />} />
                    <Route path="client/projects" element={<DashboardClientProjects />} />
                    <Route path="client/documents" element={<DashboardClientDocuments />} />
                    <Route path="client/billing" element={<DashboardClientBilling />} />
                    <Route path="client/meetings" element={<DashboardClientMeetings />} />
                    <Route path="client/settings" element={<DashboardClientSettings />} />
                    <Route path="student" element={<DashboardStudent />} />
                    <Route path="student/courses" element={<DashboardStudentCourses />} />
                    <Route path="student/assignments" element={<DashboardStudentAssignments />} />
                    <Route path="student/grades" element={<DashboardStudentGrades />} />
                    <Route path="student/schedule" element={<DashboardStudentSchedule />} />
                    <Route path="student/resources" element={<DashboardStudentResources />} />
                    <Route path="student/progress" element={<DashboardStudentProgress />} />
                    <Route path="student/projects" element={<DashboardStudentProjects />} />
                    <Route path="intern" element={<DashboardIntern />} />
                    <Route path="intern/certifications" element={<DashboardInternCertifications />} />
                    <Route path="research-collaborator" element={<DashboardResearchCollaborator />} />
                    <Route path="research-collaborator/archive" element={<DashboardResearch />} />
                    <Route path="research-collaborator/upload" element={<ResearchUpload />} />
                    <Route path="research-collaborator/collaboration" element={<DashboardCollaboration />} />
                    <Route path="research-collaborator/analytics" element={<DashboardAnalytics />} />
                    {/* These moved into the participant portal */}
                    <Route path="intern/projects" element={<Navigate to="/portal/projects" replace />} />
                    <Route path="intern/progress" element={<Navigate to="/portal/internship" replace />} />
                    <Route path="intern/feedback" element={<Navigate to="/portal/internship" replace />} />
                    <Route path="intern/papers" element={<DashboardResearch />} />
                    <Route path="auditor" element={<DashboardAuditor />} />
                    <Route path="auditor/finance" element={<DashboardAuditorFinance />} />
                    <Route path="auditor/hr" element={<DashboardAuditorHR />} />
                    <Route path="auditor/security" element={<DashboardAuditorSecurity />} />
                    <Route path="auditor/reports" element={<DashboardAuditorReports />} />
                    <Route path="auditor/compliance" element={<DashboardAuditorCompliance />} />
                    <Route path="strategic-kpis" element={<DashboardStrategicKPIs />} />
                    <Route path="hackathon" element={<DashboardHackathon />} />
                    <Route path="hackathon/verify" element={<DashboardHackathonVerify />} />
                    <Route path="hackathon/enroll" element={<DashboardHackathonEnroll />} />
                    <Route path="documents" element={<DashboardDocuments />} />
                    <Route path="chat" element={<DashboardChat />} />
                    <Route path="messages" element={<DashboardMessages />} />
                    <Route path="notifications" element={<DashboardNotifications />} />
                    <Route path="collaboration" element={<DashboardCollaboration />} />
                    <Route path="submitted-projects" element={<DashboardSubmittedProjects />} />
                  </Route>

                  {/* ===== Staff consoles — shared UI, strictly one role per account ===== */}
                  <Route
                    path="/ceo"
                    element={
                      <StaffRoleGuard role="ceo">
                        <StaffLayout />
                      </StaffRoleGuard>
                    }
                  >
                    <Route index element={<DashboardCEO />} />
                    <Route path="chat" element={<DashboardChat />} />
                    <Route path="users" element={<DashboardUsers />} />
                    <Route path="departments" element={<DashboardDepartments />} />
                    <Route path="finance" element={<DashboardFinance />} />
                    <Route path="strategic-kpis" element={<DashboardStrategicKPIs />} />
                    <Route path="analytics" element={<DashboardAnalytics />} />
                    <Route path="projects" element={<DashboardProjects />} />
                    <Route path="internships" element={<DashboardInternships />} />
                    <Route path="research" element={<DashboardResearch />} />
                    <Route path="content-manager" element={<DashboardContentManager />} />
                    <Route path="team-portfolios" element={<TeamPortfoliosAdmin />} />
                    <Route path="audit" element={<DashboardAuditLogs />} />
                    <Route path="documents" element={<DashboardDocuments />} />
                    <Route path="notifications" element={<DashboardNotifications />} />
                    <Route path="profile" element={<DashboardProfile />} />
                    <Route path="settings" element={<DashboardSettings />} />
                  </Route>

                  <Route
                    path="/hr"
                    element={
                      <StaffRoleGuard role="hr">
                        <StaffLayout />
                      </StaffRoleGuard>
                    }
                  >
                    <Route index element={<DashboardHR />} />
                    <Route path="chat" element={<DashboardChat />} />
                    <Route path="internships" element={<DashboardHRInternships />} />
                    <Route path="employees" element={<DashboardHREmployees />} />
                    <Route path="payroll" element={<DashboardHRPayroll />} />
                    <Route path="documents" element={<DashboardHRDocuments />} />
                    <Route path="documents-register" element={<DashboardDocuments />} />
                    <Route path="leave" element={<DashboardHRLeave />} />
                    <Route path="analytics" element={<DashboardHRAnalytics />} />
                    <Route path="research" element={<DashboardResearch />} />
                    <Route path="team-portfolios" element={<TeamPortfoliosAdmin />} />
                    <Route path="add-employee" element={<DashboardHRAddEmployee />} />
                    <Route path="notifications" element={<DashboardNotifications />} />
                    <Route path="profile" element={<DashboardProfile />} />
                    <Route path="settings" element={<DashboardSettings />} />
                  </Route>

                  <Route
                    path="/hod"
                    element={
                      <StaffRoleGuard role="hod">
                        <StaffLayout />
                      </StaffRoleGuard>
                    }
                  >
                    <Route index element={<DashboardHOD />} />
                    <Route path="chat" element={<DashboardChat />} />
                    <Route path="staff" element={<DashboardHODStaff />} />
                    <Route path="interns" element={<DashboardHODInterns />} />
                    <Route path="performance" element={<DashboardHODPerformance />} />
                    <Route path="budget" element={<DashboardHODBudget />} />
                    <Route path="projects" element={<DashboardHODProjects />} />
                    <Route path="research" element={<DashboardResearch />} />
                    <Route path="add-staff" element={<DashboardHODAddStaff />} />
                    <Route path="team-portfolios" element={<TeamPortfoliosAdmin />} />
                    <Route path="documents" element={<DashboardDocuments />} />
                    <Route path="notifications" element={<DashboardNotifications />} />
                    <Route path="profile" element={<DashboardProfile />} />
                    <Route path="settings" element={<DashboardSettings />} />
                  </Route>

                  {/* Legacy flat staff links → the signed-in role's own console */}
                  <Route path="/team-portfolios" element={<StaffHomeRedirect to="team-portfolios" />} />
                  <Route path="/strategic-kpis" element={<StaffHomeRedirect to="strategic-kpis" />} />

                  {/* Unified Participant Portal — one account, one profile, every program */}
                  <Route
                    path="/portal"
                    element={
                      <RequireAuth>
                        <PortalProvider>
                          <PortalLayout />
                        </PortalProvider>
                      </RequireAuth>
                    }
                  >
                    <Route index element={<PortalDashboard />} />
                    <Route path="university/:section?" element={<UniversityModule />} />
                    <Route path="internship/:section?" element={<InternshipModule />} />
                    <Route path="hackathon/:section?" element={<HackathonModule />} />
                    <Route path="projects" element={<ProjectsWorkspace />} />
                    <Route path="certificates" element={<CertificatesLibrary />} />
                    <Route path="documents" element={<DocumentsLibrary />} />
                    <Route path="calendar" element={<PortalCalendar />} />
                    <Route path="notifications" element={<PortalNotifications />} />
                    <Route path="messages" element={<PortalMessages />} />
                    <Route path="search" element={<PortalSearch />} />
                    <Route path="profile" element={<PortalProfile />} />
                    <Route path="settings" element={<PortalSettings />} />
                  </Route>

                <Route path="*" element={<NotFound />} />
              </Routes>
            </Suspense>
            <Toaster />
            <Notices />
            <DemoBar />
          </NotificationProvider>
        </UserProvider>
      </NavigationProvider>
    </AuthProvider>
  </BrowserRouter>
);

export default App;

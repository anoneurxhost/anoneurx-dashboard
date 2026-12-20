import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import {
  LayoutGrid,
  Users,
  Banknote,
  FolderOpen,
  FileText,
  GraduationCap,
  LogOut,
  Menu,
  X,
  ChevronLeft,
  ChevronRight,
  Calendar,
  Settings,
  BarChart3,
  MessageSquare,
  Bell,
  UserCheck,
  Target,
  UsersIcon,
  Building,
  Shield,
  ClipboardList,
  Briefcase,
  UserPlus,
  BookOpen,
  Upload,
  FileSearch,
  Download,
  TrendingUp,
  Award,
  Brain,
  DollarSign,
  Edit3
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { toast } from "@/components/ui/sonner";

interface DashboardSidebarProps {
  userRole: string;
  userDepartment?: string;
}

const DashboardSidebar = ({ userRole, userDepartment }: DashboardSidebarProps) => {
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  const getRoleSidebarItems = () => {
    const commonItems = [
      { icon: LayoutGrid, label: "Overview", path: `/${userRole === 'ceo' ? '' : userRole}` },
      { icon: MessageSquare, label: "Chat", path: "/chat" },
    ];

    switch (userRole) {
      case 'ceo':
        return [
          { icon: LayoutGrid, label: "Overview", path: "/ceo" },
          { icon: MessageSquare, label: "Chat", path: "/chat" },
          { icon: UsersIcon, label: "User Management", path: "/users" },
          { icon: Building, label: "Departments", path: "/departments" },
          { icon: Banknote, label: "Finance", path: "/finance" },
          { icon: TrendingUp, label: "Strategic KPIs", path: "/strategic-kpis" },
          { icon: BarChart3, label: "Analytics", path: "/analytics" },
          { icon: FolderOpen, label: "Projects", path: "/projects" },
          { icon: GraduationCap, label: "Internships", path: "/internships" },
          { icon: BookOpen, label: "Research", path: "/research" },
          { icon: Edit3, label: "Content Manager", path: "/content-manager" },
          { icon: Shield, label: "Audit Logs", path: "/audit" },
          { icon: FileSearch, label: "Documents Register", path: "/documents" },
          { icon: Settings, label: "Settings", path: "/settings" },
        ];

      case 'content-manager':
        return [
          ...commonItems,
          { icon: Edit3, label: "Page Editor", path: "/content-manager/pages" },
          { icon: FolderOpen, label: "Portfolio Management", path: "/content-manager/portfolio" },
          { icon: Briefcase, label: "Projects Management", path: "/content-manager/projects" },
          { icon: GraduationCap, label: "Arcadeum Management", path: "/content-manager/arcadeum" },
          { icon: Upload, label: "Media Library", path: "/content-manager/media" },
          { icon: Settings, label: "Settings", path: "/content-manager/settings" },
        ];

      case 'finance-manager':
        return [
          ...commonItems,
          { icon: Target, label: "Features Pricing", path: "/finance-manager/features" },
          { icon: Users, label: "Collaboration Pricing", path: "/finance-manager/collaboration" },
          { icon: DollarSign, label: "Salary Management", path: "/finance-manager/salaries" },
          { icon: TrendingUp, label: "Investment", path: "/finance-manager/investment" },
          { icon: BarChart3, label: "Financial Reports", path: "/finance-manager/reports" },
          { icon: Settings, label: "Settings", path: "/finance-manager/settings" },
        ];

      case 'client':
        return [
          ...commonItems,
          { icon: FolderOpen, label: "My Projects", path: "/client/projects" },
          { icon: FileText, label: "Documents", path: "/client/documents" },
          { icon: DollarSign, label: "Billing", path: "/client/billing" },
          { icon: Calendar, label: "Meetings", path: "/client/meetings" },
          { icon: Settings, label: "Settings", path: "/client/settings" },
        ];

      case 'student':
        return [
          ...commonItems,
          { icon: BookOpen, label: "My Courses", path: "/student/courses" },
          { icon: ClipboardList, label: "Assignments", path: "/student/assignments" },
          { icon: Award, label: "Grades", path: "/student/grades" },
          { icon: Calendar, label: "Schedule", path: "/student/schedule" },
          { icon: FileText, label: "Resources", path: "/student/resources" },
        ];

      case 'hod':
        return [
          ...commonItems,
          { icon: Users, label: "Department Staff", path: "/hod/staff" },
          { icon: GraduationCap, label: "Interns", path: "/hod/interns" },
          { icon: Target, label: "Team Performance", path: "/hod/performance" },
          { icon: Banknote, label: "Budget", path: "/hod/budget" },
          { icon: FolderOpen, label: "Projects", path: "/hod/projects" },
          { icon: BookOpen, label: "Research", path: "/hod/research" },
          { icon: UserPlus, label: "Add Staff", path: "/hod/add-staff" },
          { icon: FileSearch, label: "Documents Register", path: "/documents" },
        ];

      case 'faculty':
        return [
          { icon: LayoutGrid, label: "Overview", path: "/faculty" },
          { icon: BookOpen, label: "My Courses", path: "/faculty?tab=courses" },
          { icon: Users, label: "Students", path: "/faculty?tab=students" },
          { icon: ClipboardList, label: "Assignments", path: "/faculty?tab=assignments" },
          { icon: Award, label: "Grades", path: "/faculty?tab=grades" },
          { icon: Calendar, label: "Schedule", path: "/calendar" },
          { icon: MessageSquare, label: "Chat", path: "/chat" },
          { icon: FileSearch, label: "Documents Register", path: "/documents" },
        ];

      case 'hr':
        return [
          ...commonItems,
          { icon: GraduationCap, label: "Internships", path: "/hr/internships" },
          { icon: Users, label: "Employees", path: "/hr/employees" },
          { icon: Banknote, label: "Payroll", path: "/hr/payroll" },
          { icon: FileText, label: "Documents", path: "/hr/documents" },
          { icon: FileSearch, label: "Documents Register", path: "/documents" },
          { icon: Calendar, label: "Leave Management", path: "/hr/leave" },
          { icon: BarChart3, label: "HR Analytics", path: "/hr/analytics" },
          { icon: BookOpen, label: "Research", path: "/hr/research" },
          { icon: UserPlus, label: "Add Employee", path: "/hr/add-employee" },
        ];

      case 'employee':
        return [
          ...commonItems,
          { icon: ClipboardList, label: "My Tasks", path: "/employee/tasks" },
          { icon: TrendingUp, label: "Performance", path: "/employee/performance" },
          { icon: FileText, label: "Documents", path: "/employee/documents" },
          { icon: Calendar, label: "Leave Request", path: "/employee/leave" },
          { icon: BookOpen, label: "Research Papers", path: "/employee/research" },
          { icon: MessageSquare, label: "Support", path: "/employee/support" },
        ];

      case 'research-collaborator':
        return [
          ...commonItems,
          { icon: BookOpen, label: "Research Archive", path: "/research-collaborator/archive" },
          { icon: Upload, label: "Upload Papers", path: "/research-collaborator/upload" },
          { icon: MessageSquare, label: "Collaboration", path: "/research-collaborator/collaboration" },
          { icon: BarChart3, label: "Paper Analytics", path: "/research-collaborator/analytics" },
          { icon: Brain, label: "AI Assistant", path: "/research-collaborator/ai-assistant" },
        ];

      case 'auditor':
        return [
          ...commonItems,
          { icon: FileSearch, label: "Finance Audit", path: "/auditor/finance" },
          { icon: Users, label: "HR Audit", path: "/auditor/hr" },
          { icon: Shield, label: "Security Logs", path: "/auditor/security" },
          { icon: Download, label: "Export Reports", path: "/auditor/reports" },
          { icon: BarChart3, label: "Compliance", path: "/auditor/compliance" },
        ];

      case 'intern':
        return [
          ...commonItems,
          { icon: ClipboardList, label: "My Projects", path: "/intern/projects" },
          { icon: Target, label: "Progress Tracking", path: "/intern/progress" },
          { icon: BookOpen, label: "Assigned Papers", path: "/intern/papers" },
          { icon: MessageSquare, label: "Mentor Feedback", path: "/intern/feedback" },
          { icon: Award, label: "Certificates", path: "/intern/certifications" },
        ];

      default:
        return commonItems;
    }
  };

  const sidebarItems = getRoleSidebarItems();

  const handleLogout = () => {
    localStorage.removeItem("user");
    toast("Logged out successfully");
    navigate("/");
  };

  const isActive = (path: string) => {
    if (path === "/" || path === "/") {
      return location.pathname === "/" || location.pathname === "/";
    }
    return location.pathname.startsWith(path);
  };

  const SidebarContent = () => (
    <div className="flex flex-col bg-black/10 backdrop-blur-xl border border-gray-700/50 rounded-xl overflow-hidden shadow-2xl h-full">
      {/* Navigation */}
      <nav className="flex-1 p-4 space-y-1 overflow-y-auto">
        {sidebarItems.map((item) => (
          <Link
            key={item.path}
            to={item.path}
            className={`flex items-center space-x-3 px-3 py-3 rounded-lg transition-all duration-200 ${
              isActive(item.path)
                ? "bg-blue-600/80 text-white shadow-lg backdrop-blur-sm"
                : "text-gray-300 hover:text-white hover:bg-gray-700/50"
            }`}
            onClick={() => setIsMobileOpen(false)}
          >
            <item.icon size={20} />
            {!isCollapsed && <span className="font-medium">{item.label}</span>}
          </Link>
        ))}
      </nav>

      {/* Logout */}
      <div className="p-4 border-t border-gray-700/50">
        <Button
          variant="ghost"
          onClick={handleLogout}
          className={`w-full justify-start text-gray-300 hover:text-white hover:bg-red-600/20 ${
            isCollapsed ? "px-3" : ""
          }`}
        >
          <LogOut size={20} />
          {!isCollapsed && <span className="ml-3">Logout</span>}
        </Button>
      </div>
    </div>
  );

  return (
    <>
      {/* Mobile Menu Button */}
      <Button
        variant="ghost"
        size="icon"
        onClick={() => setIsMobileOpen(true)}
        className="lg:hidden fixed top-4 left-4 z-50 text-white bg-black/50 backdrop-blur-md hover:bg-black/70"
      >
        <Menu size={24} />
      </Button>

      {/* Mobile Sidebar */}
      {isMobileOpen && (
        <div className="lg:hidden fixed inset-0 z-40 flex">
          <div
            className="fixed inset-0 bg-black/60 backdrop-blur-sm"
            onClick={() => setIsMobileOpen(false)}
          />
          <div className="relative w-64 h-full p-4">
            <div className="absolute top-4 right-4">
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setIsMobileOpen(false)}
                className="text-gray-400 hover:text-white"
              >
                <X size={20} />
              </Button>
            </div>
            <SidebarContent />
          </div>
        </div>
      )}

      {/* Desktop Sidebar (starts under TopBar) */}
      <div
        className={`hidden lg:flex fixed left-0 top-16 h-[calc(100vh-4rem)] z-30 ${
          isCollapsed ? "w-20" : "w-72"
        } transition-all duration-300 p-4`}
      >
        <SidebarContent />
      </div>

      {/* Spacer for fixed sidebar */}
      <div
        className={`hidden lg:block ${
          isCollapsed ? "w-20" : "w-72"
        } transition-all duration-300 flex-shrink-0`}
      />
    </>
  );
};

export default DashboardSidebar;
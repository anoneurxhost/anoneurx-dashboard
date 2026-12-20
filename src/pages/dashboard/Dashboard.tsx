
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

const Dashboard = () => {
  const navigate = useNavigate();

  useEffect(() => {
    const userData = localStorage.getItem("user");
    if (!userData) {
      navigate("/login");
      return;
    }

    const user = JSON.parse(userData);
    const roleRoutes = {
      'ceo': '/ceo',
      'content-manager': '/content-manager',
      'finance-manager': '/finance',
      'hr': '/hr',
      'hod': '/hod',
      'employee': '/employee',
      'intern': '/intern',
      'student': '/student',
      'client': '/client',
      'research-collaborator': '/research-collaborator',
      'auditor': '/auditor',
      'faculty': '/faculty'
    };

    // Get primary role (first role in array or fallback)
    const primaryRole = Array.isArray(user.roles) ? user.roles[0] : user.role;

    // Participant portal — students, interns and hackathon participants share
    // one unified dashboard, or any user explicitly enrolled in programs.
    const participantRoles = ['student', 'intern', 'hackathon', 'participant'];
    const isParticipant =
      Array.isArray(user.memberships) && user.memberships.length > 0
        ? true
        : participantRoles.includes(primaryRole);

    const targetRoute = isParticipant
      ? '/portal'
      : roleRoutes[primaryRole as keyof typeof roleRoutes] || '/profile';
    
    // Always redirect from base dashboard route to role-specific route
    if (window.location.pathname === '/') {
      navigate(targetRoute, { replace: true });
    }
  }, [navigate]);

  return null; // This will be handled by the routing in App.tsx
};

export default Dashboard;

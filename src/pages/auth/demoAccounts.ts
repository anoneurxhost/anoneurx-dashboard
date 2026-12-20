import type { ProgramId } from "../portal/types";

export interface DemoAccount {
  email: string;
  label: string;
  description: string;
  name: string;
  initials: string;
  roles: string[];
  memberships: ProgramId[];
  anxId: string;
  programIds: Partial<Record<ProgramId, string>>;
  /** Participants land in the portal; staff accounts land in role dashboards. */
  group: "participant" | "staff";
}

/**
 * Demo accounts. Participants are enrolled in a single program, each with its
 * own ANONEURX account id (ANX26…) and per-program participant id. Staff and
 * leadership accounts cover the remaining roles (faculty, HR, HOD, CEO,
 * employee) and share the organization-wide document set.
 */
export const DEMO_ACCOUNTS: DemoAccount[] = [
  {
    email: "student@anoneurx.com",
    label: "University Student",
    description: "Enrolled in the University program",
    name: "Areeba Fatima",
    initials: "AF",
    roles: ["student", "participant"],
    memberships: ["university"],
    anxId: "ANX26STU00015",
    programIds: {
      university: "ANX26STU00015",
    },
    group: "participant",
  },
  {
    email: "internship@anoneurx.com",
    label: "Intern",
    description: "Enrolled in the Internship program",
    name: "Hassan Ali",
    initials: "HA",
    roles: ["intern", "participant"],
    memberships: ["internship"],
    anxId: "ANX26INT00008",
    programIds: {
      internship: "ANX26INT00008",
    },
    group: "participant",
  },
  {
    email: "hackathon@anoneurx.com",
    label: "Hackathon Participant",
    description: "Enrolled in the Hackathon program",
    name: "Zainab Tariq",
    initials: "ZT",
    roles: ["hackathon", "participant"],
    memberships: ["hackathon"],
    anxId: "ANX26HAK00003",
    programIds: {
      hackathon: "ANX26HAK00003",
    },
    group: "participant",
  },
  {
    email: "faculty@anoneurx.com",
    label: "Faculty",
    description: "Anoneurx University faculty member",
    name: "Dr. Adnan Malik",
    initials: "AM",
    roles: ["faculty", "employee"],
    memberships: [],
    anxId: "ANX26FAC00004",
    programIds: {},
    group: "staff",
  },
  {
    email: "hr@anoneurx.com",
    label: "HR Manager",
    description: "People Operations — hiring, payroll and leave",
    name: "Sana Iqbal",
    initials: "SI",
    roles: ["hr"],
    memberships: [],
    anxId: "ANX26HRM00002",
    programIds: {},
    group: "staff",
  },
  {
    email: "hod@anoneurx.com",
    label: "Head of Department",
    description: "Department staff, interns and budget",
    name: "Ahmed Raza",
    initials: "AR",
    roles: ["hod"],
    memberships: [],
    anxId: "ANX26HOD00003",
    programIds: {},
    group: "staff",
  },
  {
    email: "ceo@anoneurx.com",
    label: "Founder & CEO",
    description: "Full organization overview and controls",
    name: "Omar Siddiqui",
    initials: "OS",
    roles: ["ceo"],
    memberships: [],
    anxId: "ANX26CEO00001",
    programIds: {},
    group: "staff",
  },
  {
    email: "employee@anoneurx.com",
    label: "Employee",
    description: "Tasks, documents, leave and support",
    name: "Bilal Ahmed",
    initials: "BA",
    roles: ["employee"],
    memberships: [],
    anxId: "ANX26EMP00021",
    programIds: {},
    group: "staff",
  },
  {
    email: "finance@anoneurx.com",
    label: "Finance Manager",
    description: "Budgets, transactions and financial reports",
    name: "Amina Khan",
    initials: "AK",
    roles: ["finance-manager"],
    memberships: [],
    anxId: "ANX26FIN00001",
    programIds: {},
    group: "staff",
  },
  {
    email: "content@anoneurx.com",
    label: "Content Manager",
    description: "Media, pages, projects and portfolio management",
    name: "Omar Farooq",
    initials: "OF",
    roles: ["content-manager"],
    memberships: [],
    anxId: "ANX26CNT00001",
    programIds: {},
    group: "staff",
  },
  {
    email: "client@anoneurx.com",
    label: "Client",
    description: "Projects, documents, billing and meetings",
    name: "Farah Aziz",
    initials: "FA",
    roles: ["client"],
    memberships: [],
    anxId: "ANX26CLI00001",
    programIds: {},
    group: "staff",
  },
  {
    email: "auditor@anoneurx.com",
    label: "Auditor",
    description: "Finance, HR, security and compliance audits",
    name: "Kamran Yousaf",
    initials: "KY",
    roles: ["auditor"],
    memberships: [],
    anxId: "ANX26AUD00001",
    programIds: {},
    group: "staff",
  },
  {
    email: "researcher@anoneurx.com",
    label: "Research Collaborator",
    description: "Research archive, papers and collaborations",
    name: "Dr. Nadia Hussain",
    initials: "NH",
    roles: ["research-collaborator"],
    memberships: [],
    anxId: "ANX26RES00001",
    programIds: {},
    group: "staff",
  },
];

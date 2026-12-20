import DashboardLayout from "@/layouts/DashboardLayout";
import ResearchSection from "@/components/dashboard/ResearchSection";

/** The research archive with the "add paper" form already open. */
const ResearchUpload = () => (
  <DashboardLayout title="Upload paper">
    <ResearchSection startAdding />
  </DashboardLayout>
);

export default ResearchUpload;

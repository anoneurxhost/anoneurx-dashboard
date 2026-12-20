import { useEffect, useState } from "react";
import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { paymentApi, projectApi } from "@/services/api";
import { rowsOf } from "@/services/rows";

const axis = { stroke: "#9ca3af", fontSize: 12, tickLine: false, axisLine: false } as const;
const tip = { contentStyle: { background: "#0b0b12", border: "1px solid rgba(255,255,255,.15)", borderRadius: 6, color: "#fff" }, cursor: { fill: "rgba(255,255,255,.06)" } };
const None = ({ text }: { text: string }) => <p className="flex h-64 items-center justify-center text-gray-300">{text}</p>;

/** Completed payments for the last six months. */
export const RevenueChart = () => {
  const [data, setData] = useState<{ month: string; revenue: number }[] | null>(null);
  useEffect(() => {
    paymentApi.getStats().then((r) => setData(r.data?.monthlyBreakdown ?? []));
  }, []);
  if (!data) return <None text="Loading..." />;
  if (!data.length) return <None text="No payments yet." />;
  return (
    <ResponsiveContainer width="100%" height={256}>
      <BarChart data={data}>
        <CartesianGrid vertical={false} stroke="rgba(255,255,255,.08)" />
        <XAxis dataKey="month" {...axis} />
        <YAxis {...axis} width={48} tickFormatter={(v: number) => `$${Math.round(v / 1000)}k`} />
        <Tooltip {...tip} formatter={(v: number) => [`$${v.toLocaleString()}`, "Revenue"]} />
        <Bar dataKey="revenue" fill="#60a5fa" radius={[4, 4, 0, 0]} />
      </BarChart>
    </ResponsiveContainer>
  );
};

/** How many projects each department runs. */
export const ProjectsChart = () => {
  const [data, setData] = useState<{ department: string; projects: number }[] | null>(null);
  useEffect(() => {
    projectApi.getAll({ limit: 200 }).then((r) => {
      const by = new Map<string, number>();
      rowsOf<{ department: string }>(r).forEach((p) => by.set(p.department, (by.get(p.department) ?? 0) + 1));
      setData([...by].map(([department, projects]) => ({ department, projects })).sort((a, b) => b.projects - a.projects));
    });
  }, []);
  if (!data) return <None text="Loading..." />;
  if (!data.length) return <None text="No projects yet." />;
  return (
    <ResponsiveContainer width="100%" height={256}>
      <BarChart data={data} layout="vertical">
        <XAxis type="number" allowDecimals={false} {...axis} />
        <YAxis type="category" dataKey="department" width={150} {...axis} />
        <Tooltip {...tip} />
        <Bar dataKey="projects" name="Projects" fill="#a78bfa" radius={[0, 4, 4, 0]} />
      </BarChart>
    </ResponsiveContainer>
  );
};

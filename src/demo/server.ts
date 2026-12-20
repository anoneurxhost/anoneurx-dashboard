/**
 * A stand-in for the Anoneurx API that runs in the browser. It answers the same
 * addresses with the same shapes as the Rust backend, starting from sample data
 * and keeping changes in localStorage.
 */
import sample from "./sample.json";

type Row = Record<string, any>;
type Db = Record<string, Row[]>;

const KEY = "demo:db:v1";
const DAY = 86_400_000;
const ago = (days: number) => new Date(Date.now() - days * DAY).toISOString();

const seed = (): Db => {
  const db = structuredClone(sample) as unknown as Db;
  // Recent dates, so "last 30 days" views always have something to show.
  db.payments.forEach((p, i) => (p.createdAt = p.updatedAt = ago(i < 9 ? i * 3 + 1 : 30 + (i - 8) * 21)));
  db.leaves.forEach((l, i) => {
    l.createdAt = l.updatedAt = ago(i);
    l.startDate = ago(-(i * 4 + 2)).slice(0, 10);
    l.endDate = ago(-(i * 4 + 2 + (i % 4))).slice(0, 10);
  });
  for (const rows of Object.values(db)) rows.forEach((r, i) => (r.createdAt ??= r.updatedAt = ago(i * 2)));
  db.notifications = [
    { id: "n1", title: "Welcome to the demo", message: "Look around. Everything here is sample data.", type: "info", read: false, createdAt: ago(0) },
    { id: "n2", title: "Leave request", message: "Bilal Ahmed asked for leave.", type: "warning", read: false, createdAt: ago(0.2) },
    { id: "n3", title: "Internship pipeline", message: "New internship applications are waiting for review.", type: "info", read: true, createdAt: ago(1) },
  ];
  db.files = [];
  return db;
};

let cache: Db | null = null;
const load = (): Db => {
  if (cache) return cache;
  try {
    cache = JSON.parse(localStorage.getItem(KEY) ?? "null");
  } catch {
    /* unreadable: start again */
  }
  return (cache ??= seed());
};
const save = () => {
  try {
    localStorage.setItem(KEY, JSON.stringify(cache));
  } catch {
    /* storage full or blocked: changes last until the page closes */
  }
};

/** Forget every demo change in this browser. */
export const resetDemo = () => {
  Object.keys(localStorage)
    .filter((k) => k.startsWith("demo:") || k === "researchPapers" || k === "projects")
    .forEach((k) => localStorage.removeItem(k));
  cache = null;
};

const TABLES: Record<string, string> = { leave: "leaves" };
const out = (r: Row) => ({ ...r, _id: r.id ?? r._id });
const sum = (rows: Row[], key = "amount") => rows.reduce((t, r) => t + (Number(r[key]) || 0), 0);
const reply = (data: unknown, status = 200) => ({ status, body: { success: true, data } });
const fail = (status: number, message: string) => ({ status, body: { success: false, message } });

const paymentStats = (db: Db, q: URLSearchParams) => {
  const rows = between(db.payments, q);
  const by = (s: string) => rows.filter((p) => p.status === s);
  const monthlyBreakdown = Array.from({ length: 6 }, (_, i) => {
    const d = new Date();
    d.setDate(1);
    d.setMonth(d.getMonth() - (5 - i));
    const month = db.payments.filter((p) => p.status === "completed" && p.createdAt.slice(0, 7) === d.toISOString().slice(0, 7));
    return { month: d.toLocaleString("en", { month: "short" }), revenue: sum(month), expenses: Math.round(sum(db.staff, "salary") / 12 / 10) };
  });
  return {
    totalRevenue: sum(by("completed")),
    totalCompleted: sum(by("completed")),
    totalPending: sum(by("pending")),
    totalFailed: sum(by("failed")),
    transactionCount: rows.length,
    averageTransaction: rows.length ? sum(rows) / rows.length : 0,
    monthlyPayroll: Math.round(sum(db.staff, "salary") / 12),
    monthlyBreakdown,
  };
};

const between = (rows: Row[], q: URLSearchParams) => {
  const from = q.get("startDate");
  const to = q.get("endDate");
  return rows.filter((r) => (!from || r.createdAt.slice(0, 10) >= from) && (!to || r.createdAt.slice(0, 10) <= to));
};

const count = (rows: Row[], key: string) =>
  rows.reduce<Record<string, number>>((t, r) => ({ ...t, [r[key]]: (t[r[key]] ?? 0) + 1 }), {});

const list = (rows: Row[], q: URLSearchParams) => {
  const search = (q.get("search") ?? q.get("q") ?? "").toLowerCase();
  const skip = new Set(["page", "limit", "search", "q", "startDate", "endDate", "sort", "order"]);
  let found = between(rows, q);
  q.forEach((v, k) => {
    if (!skip.has(k) && v && v !== "undefined" && v !== "all") found = found.filter((r) => String(r[k] ?? "").toLowerCase() === v.toLowerCase());
  });
  if (search) found = found.filter((r) => JSON.stringify(r).toLowerCase().includes(search));
  found = [...found].sort((a, b) => String(b.createdAt).localeCompare(String(a.createdAt)));
  const limit = Math.max(1, Number(q.get("limit")) || 20);
  const page = Math.max(1, Number(q.get("page")) || 1);
  return { data: found.slice((page - 1) * limit, page * limit).map(out), total: found.length, page, limit, totalPages: Math.ceil(found.length / limit) };
};

export const demoRequest = (path: string, method = "GET", body: Row = {}): { status: number; body: any } => {
  const url = new URL(path, "http://demo");
  const q = url.searchParams;
  const [name, id, action] = url.pathname.replace(/^\/api\//, "/").split("/").filter(Boolean);
  const db = load();

  if (name === "auth") return fail(503, "Accounts aren't available in the demo. Choose a dashboard to explore instead.");
  if (name === "analytics") {
    if (id === "monthly") return reply(paymentStats(db, new URLSearchParams()).monthlyBreakdown);
    return reply({ totalStaff: db.staff.length, totalProjects: db.projects.length, activeProjects: db.projects.filter((p) => p.status === "active").length, activeInterns: db.interns.filter((i) => i.status === "active").length });
  }
  if (name === "payments" && id === "stats") return reply(paymentStats(db, q));
  if (name === "applications" && id === "stats") return reply({ total: db.applications.length, byStatus: count(db.applications, "status") });
  if (name === "applications" && id === "search") return reply(list(db.applications, q).data);
  if (name === "team" && id === "departments") return reply([...new Set(db.team.map((t) => t.department))].sort());
  if (name === "team" && id === "stats") return reply({ totalMembers: db.team.length, departments: Object.keys(count(db.team, "department")).length });
  if (name === "blogs" && id === "stats") return reply({ total: db.blogs.length, ...count(db.blogs, "status") });
  if (name === "pages" || name === "pricing") {
    const key = name === "pages" ? "pageType" : "category";
    const value = name === "pages" ? "content" : "data";
    const which = id === "public" ? action : id;
    let row = db[name].find((r) => r[key] === which);
    if (method === "PUT") {
      if (!row) db[name].push((row = { [key]: which }));
      row[value] = body[value] ?? body;
      save();
    }
    return reply(row?.[value] ?? null);
  }

  const table = db[TABLES[name] ?? name];
  if (!table) return fail(404, "Not found");

  if (name === "notifications") {
    if (id === "user") {
      if (method === "PATCH") {
        table.forEach((n) => (n.read = true));
        save();
        return reply({ updated: table.length });
      }
      const [, , , extra] = url.pathname.replace(/^\/api\//, "/").split("/").filter(Boolean);
      return extra === "unread-count" ? reply({ count: table.filter((n) => !n.read).length }) : reply(list(table, q).data);
    }
    if (method === "PATCH") body = { read: true };
  }

  const now = new Date().toISOString();
  if (!id) {
    if (method === "POST") {
      const row = { status: "pending", ...body, id: crypto.randomUUID(), createdAt: now, updatedAt: now };
      table.unshift(row);
      save();
      return reply(out(row), 201);
    }
    return name === "departments" ? reply(table.map(out)) : reply(list(table, q));
  }

  const at = table.findIndex((r) => r.id === id || r._id === id);
  if (at < 0) return fail(404, "Not found");
  if (method === "DELETE") {
    table.splice(at, 1);
    save();
    return reply({ deleted: true });
  }
  if (method === "PUT" || method === "PATCH") {
    Object.assign(table[at], body, { id: table[at].id, updatedAt: now });
    save();
  }
  return reply(out(table[at]));
};

/** The same, shaped like a fetch() response. */
export const demoFetch = async (path: string, init: RequestInit = {}): Promise<Response> => {
  const body = typeof init.body === "string" ? JSON.parse(init.body || "{}") : {};
  const res = demoRequest(path, init.method ?? "GET", body);
  return new Response(JSON.stringify(res.body), { status: res.status, headers: { "Content-Type": "application/json" } });
};

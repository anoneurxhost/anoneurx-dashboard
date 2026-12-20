import { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { X } from "lucide-react";
import { useAuth } from "@/contexts/AuthContext";
import { DEMO } from "./mode";
import { resetDemo } from "./server";

const link = "rounded px-2 py-1 font-medium text-white underline-offset-2 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/70";

/** Says plainly that this is a demo, on every dashboard page. */
const DemoBar = () => {
  const [hidden, setHidden] = useState(false);
  const { logout } = useAuth();
  const navigate = useNavigate();
  const { pathname } = useLocation();
  if (!DEMO || hidden || pathname === "/auth") return null;
  return (
    <aside aria-label="Demo" className="fixed bottom-3 left-1/2 z-[60] flex w-max max-w-[calc(100vw-1.5rem)] -translate-x-1/2 items-center gap-1 rounded-md bg-violet-900/95 py-1 pl-3 pr-1 text-xs text-violet-100 shadow-xl ring-1 ring-white/15">
      <span><strong className="text-white">Demo.</strong> Sample data, saved only in this browser.</span>
      <button type="button" className={link} onClick={() => { logout(); navigate("/auth"); }}>Switch role</button>
      <button type="button" className={link} onClick={() => { resetDemo(); window.location.reload(); }}>Reset</button>
      <button type="button" aria-label="Hide demo notice" className={link} onClick={() => setHidden(true)}><X className="h-3.5 w-3.5" /></button>
    </aside>
  );
};

export default DemoBar;

import { ArrowRight } from "lucide-react";
import { DEMO_ACCOUNTS, type DemoAccount } from "@/pages/auth/demoAccounts";
import logo from "@/assets/logo.jpeg";

const GROUPS = [
  { id: "staff", title: "Staff and partners" },
  { id: "participant", title: "Students and participants" },
] as const;

/** Sign-in screen while there is no backend: pick a role, no password. */
const DemoEntry = ({ onPick }: { onPick: (a: DemoAccount) => void }) => (
  <div>
    <div className="text-center">
      <img src={logo} alt="" className="mx-auto h-14 w-14 object-contain" />
      <p className="mt-2 font-brand text-xl font-semibold tracking-wider text-white">Anoneurx</p>
      <h1 className="mt-6 text-3xl font-semibold tracking-tight text-white">Choose a dashboard</h1>
      <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-white/75">
        This is a demo with sample data. No account is needed, and anything you change stays in this browser.
      </p>
    </div>
    {GROUPS.map((g) => (
      <section key={g.id} className="mt-8">
        <h2 className="text-sm font-semibold text-white">{g.title}</h2>
        <ul className="mt-3 grid gap-2 sm:grid-cols-2">
          {DEMO_ACCOUNTS.filter((a) => a.group === g.id).map((a) => (
            <li key={a.email}>
              <button
                type="button"
                onClick={() => onPick(a)}
                className="group flex h-full w-full items-center justify-between gap-3 rounded-md bg-black/25 px-4 py-3 text-left transition-colors hover:bg-black/45 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/70"
              >
                <span>
                  <span className="block text-sm font-medium text-white">{a.label}</span>
                  <span className="mt-0.5 block text-xs text-white/65">{a.description}</span>
                </span>
                <ArrowRight className="h-4 w-4 shrink-0 text-white/50 transition-transform group-hover:translate-x-0.5 group-hover:text-white" />
              </button>
            </li>
          ))}
        </ul>
      </section>
    ))}
  </div>
);

export default DemoEntry;

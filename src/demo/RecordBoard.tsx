import { useState, type FormEvent } from "react";
import { Download, Plus, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { downloadCsv } from "./actions";
import { useStored } from "./useStored";

export interface Field {
  key: string;
  label: string;
  type?: "text" | "date" | "number";
  options?: string[];
}
type Row = { id: string } & Record<string, string>;

const control = "h-9 rounded-md border border-white/15 bg-black/40 px-2 text-sm text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500";

/** A small editable list (add, change, delete, export), saved in this browser. */
const RecordBoard = ({ name, noun, fields, initial }: { name: string; noun: string; fields: Field[]; initial: Omit<Row, "id">[] }) => {
  const [rows, setRows] = useStored<Row[]>(`demo:board:${name}`, initial.map((r, i) => ({ ...r, id: String(i) }) as Row));
  const [adding, setAdding] = useState(false);

  const add = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const values = Object.fromEntries(new FormData(e.currentTarget)) as Record<string, string>;
    setRows((r) => [{ ...values, id: crypto.randomUUID() }, ...r]);
    setAdding(false);
  };
  const change = (id: string, key: string, value: string) => setRows((r) => r.map((x) => (x.id === id ? { ...x, [key]: value } : x)));

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap justify-end gap-2">
        <Button type="button" variant="outline" size="sm" onClick={() => downloadCsv(name, [fields.map((f) => f.label), ...rows.map((r) => fields.map((f) => r[f.key] ?? ""))])}>
          <Download className="mr-2 h-4 w-4" /> Export
        </Button>
        <Button type="button" size="sm" onClick={() => setAdding((a) => !a)} aria-expanded={adding}>
          <Plus className="mr-2 h-4 w-4" /> Add {noun}
        </Button>
      </div>

      {adding && (
        <form onSubmit={add} className="grid gap-3 rounded-lg border border-white/10 bg-white/5 p-4 sm:grid-cols-2 lg:grid-cols-4">
          {fields.map((f) => (
            <label key={f.key} className="space-y-1 text-sm text-gray-300">
              <span className="block">{f.label}</span>
              {f.options ? (
                <select name={f.key} className={`${control} w-full`}>
                  {f.options.map((o) => <option key={o}>{o}</option>)}
                </select>
              ) : (
                <Input name={f.key} type={f.type ?? "text"} required className="h-9 border-white/15 bg-black/40 text-white" />
              )}
            </label>
          ))}
          <div className="flex items-end gap-2 sm:col-span-2 lg:col-span-4">
            <Button type="submit" size="sm">Save {noun}</Button>
            <Button type="button" size="sm" variant="ghost" onClick={() => setAdding(false)}>Cancel</Button>
          </div>
        </form>
      )}

      {rows.length === 0 ? (
        <p className="rounded-lg border border-white/10 py-10 text-center text-gray-300">Nothing here yet. Add the first {noun}.</p>
      ) : (
        <div className="overflow-x-auto rounded-lg border border-white/10">
          <table className="w-full text-left text-sm">
            <thead className="bg-white/5 text-gray-300">
              <tr>
                {fields.map((f) => <th key={f.key} className="px-4 py-3 font-medium">{f.label}</th>)}
                <th className="w-12"><span className="sr-only">Delete</span></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/10 text-white">
              {rows.map((r) => (
                <tr key={r.id}>
                  {fields.map((f) => (
                    <td key={f.key} className="px-4 py-3">
                      {f.options ? (
                        <select value={r[f.key]} aria-label={f.label} onChange={(e) => change(r.id, f.key, e.target.value)} className={control}>
                          {f.options.map((o) => <option key={o}>{o}</option>)}
                        </select>
                      ) : r[f.key]}
                    </td>
                  ))}
                  <td className="pr-3">
                    <Button type="button" variant="ghost" size="icon" aria-label={`Delete ${noun}`} onClick={() => setRows((all) => all.filter((x) => x.id !== r.id))} className="text-gray-300 hover:text-red-400">
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default RecordBoard;

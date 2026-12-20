/** The rows of an API list reply, whether the list is paginated ({ data: { data: [] } }) or plain ({ data: [] }). */
export const rowsOf = <T,>(res: unknown): T[] => {
  const data = (res as { data?: unknown } | null)?.data;
  const rows = Array.isArray(data) ? data : (data as { data?: unknown } | null | undefined)?.data;
  return Array.isArray(rows) ? (rows as T[]) : [];
};

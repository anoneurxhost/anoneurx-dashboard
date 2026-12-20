/** Where this app lives. */
export const SITE = "https://dashboards.anoneurx.com";

/** The public website, for links that leave the dashboards (terms, contact, profiles...). */
export const MAIN_SITE = ((import.meta.env.VITE_MAIN_SITE_URL as string | undefined) ?? "https://anoneurx.com/en-us").replace(/\/+$/, "");

export const canonicalPath = (path: string): string => (path.startsWith("/") ? path : `/${path}`);

export const canonicalUrl = (path: string): string => `${SITE}${canonicalPath(path)}`;

import { Link } from "react-router-dom";

const NotFound = () => (
  <main className="flex min-h-screen flex-col items-center justify-center bg-black px-6 text-center">
    <h1 className="text-4xl font-bold tracking-tight text-white">Page not found</h1>
    <p className="mt-3 text-white/70">This dashboard page doesn't exist or has moved.</p>
    <Link to="/" className="mt-8 rounded-md bg-white px-5 py-2.5 text-sm font-semibold text-black hover:bg-white/90">
      Go to your dashboard
    </Link>
  </main>
);

export default NotFound;

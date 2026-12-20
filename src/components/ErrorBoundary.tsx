import { Component, type ReactNode } from "react";

export class ErrorBoundary extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  componentDidCatch(error: unknown) {
    console.error("Dashboard crashed", error);
  }

  render() {
    if (!this.state.failed) return this.props.children;
    return (
      <main className="flex min-h-screen flex-col items-center justify-center bg-black px-6 text-center">
        <h1 className="text-3xl font-bold tracking-tight text-white">This page stopped working</h1>
        <p className="mt-3 text-white/70">Reload to try again. If it keeps happening, contact support.</p>
        <button type="button" onClick={() => window.location.reload()} className="mt-8 rounded-md bg-white px-5 py-2.5 text-sm font-semibold text-black hover:bg-white/90">
          Reload
        </button>
      </main>
    );
  }
}

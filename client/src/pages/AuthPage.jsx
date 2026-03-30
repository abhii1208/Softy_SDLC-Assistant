import { useEffect, useState } from "react";
import { Navigate } from "react-router-dom";
import { useAuth } from "../contexts/AuthContext";
import SoftyLogo from "../components/SoftyLogo";

const AuthPage = () => {
  const { isAuthenticated, login, register, authLoading } = useAuth();
  const [mode, setMode] = useState("register");
  const [form, setForm] = useState({
    name: "Demo User",
    email: "demo@sdlc.ai",
    password: "password123"
  });
  const [error, setError] = useState("");

  useEffect(() => {
    setError("");
  }, [mode]);

  if (isAuthenticated) {
    return <Navigate to="/app" replace />;
  }

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError("");
    try {
      if (mode === "register") {
        await register(form);
      } else {
        await login({ email: form.email, password: form.password });
      }
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div className="grid min-h-screen lg:grid-cols-[1.1fr_0.9fr]">
      <section className="relative hidden overflow-hidden bg-brand-900 px-12 py-16 text-white lg:block">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(134,239,172,0.25),transparent_32%),radial-gradient(circle_at_bottom_right,rgba(220,252,231,0.16),transparent_25%)]" />
        <div className="relative z-10 max-w-xl">
          <p className="rounded-full border border-white/20 px-4 py-2 text-sm text-white/80 inline-block">
            Softy smart planning workspace
          </p>
          <h1 className="mt-8 text-5xl font-semibold leading-tight">
            Turn raw ideas into clear, investor-ready SDLC documentation.
          </h1>
          <p className="mt-6 text-lg text-white/75">
            Softy captures requirements, expectations, and delivery goals, then generates a full software planning package including SRS, timeline, design, cost, testing, and deployment documentation.
          </p>
        </div>
      </section>

      <section className="flex items-center justify-center px-6 py-10">
        <form
          onSubmit={handleSubmit}
          className="w-full max-w-md rounded-[32px] border border-slate-200 bg-white p-8 shadow-soft"
        >
          <SoftyLogo />
          <h2 className="mt-4 text-3xl font-semibold text-slate-900">
            {mode === "register" ? "Create your workspace" : "Welcome back"}
          </h2>
          <p className="mt-2 text-sm text-slate-500">
            Use the seeded demo credentials or create a new account.
          </p>

          <div className="mt-8 space-y-4">
            {mode === "register" ? (
              <input
                value={form.name}
                onChange={(event) => setForm({ ...form, name: event.target.value })}
                placeholder="Full name"
                className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none focus:border-brand-500"
              />
            ) : null}
            <input
              value={form.email}
              onChange={(event) => setForm({ ...form, email: event.target.value })}
              placeholder="Email address"
              className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none focus:border-brand-500"
            />
            <input
              type="password"
              value={form.password}
              onChange={(event) => setForm({ ...form, password: event.target.value })}
              placeholder="Password"
              className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none focus:border-brand-500"
            />
          </div>

          {error ? <p className="mt-4 text-sm text-red-600">{error}</p> : null}

          <button
            type="submit"
            disabled={authLoading}
            className="mt-8 w-full rounded-full bg-brand-600 px-5 py-3 font-medium text-white transition hover:bg-brand-700 disabled:opacity-60"
          >
            {authLoading ? "Please wait..." : mode === "register" ? "Register" : "Login"}
          </button>

          <button
            type="button"
            onClick={() => setMode(mode === "register" ? "login" : "register")}
            className="mt-4 w-full text-sm text-slate-500"
          >
            {mode === "register"
              ? "Already have an account? Login"
              : "Need an account? Register"}
          </button>
        </form>
      </section>
    </div>
  );
};

export default AuthPage;

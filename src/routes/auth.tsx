import { createFileRoute, useNavigate, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { lovable } from "@/integrations/lovable";

export const Route = createFileRoute("/auth")({
  head: () => ({
    meta: [
      { title: "Admin sign in — Nkumeh Favour Alozie" },
      { name: "description", content: "Sign in to manage portfolio content." },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: AuthPage,
});

function AuthPage() {
  const navigate = useNavigate();
  const [mode, setMode] = useState<"signin" | "signup">("signin");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [msg, setMsg] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => {
      if (data.session) navigate({ to: "/admin", replace: true });
    });
  }, [navigate]);

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setMsg(null);
    setLoading(true);
    try {
      if (mode === "signup") {
        const { error } = await supabase.auth.signUp({
          email,
          password,
          options: { emailRedirectTo: `${window.location.origin}/admin` },
        });
        if (error) throw error;
        setMsg("Check your email to confirm your account, then sign in.");
      } else {
        const { error } = await supabase.auth.signInWithPassword({ email, password });
        if (error) throw error;
        navigate({ to: "/admin", replace: true });
      }
    } catch (err: any) {
      setMsg(err.message ?? "Something went wrong.");
    } finally {
      setLoading(false);
    }
  };

  const onGoogle = async () => {
    setMsg(null);
    const result = await lovable.auth.signInWithOAuth("google", {
      redirect_uri: window.location.origin,
    });
    if (result.error) { setMsg(result.error.message ?? "Google sign in failed."); return; }
    if (result.redirected) return;
    navigate({ to: "/admin", replace: true });
  };

  return (
    <div className="min-h-screen bg-background text-white">
      <div className="mx-auto flex min-h-screen max-w-md flex-col justify-center px-6 py-16">
        <Link to="/" className="text-xs uppercase tracking-[0.3em] text-[color:var(--muted-2)] hover:text-[color:var(--ember)]">← Back to portfolio</Link>
        <h1 className="mt-6 text-4xl font-bold" style={{ fontFamily: "var(--font-display)" }}>
          {mode === "signin" ? "Admin sign in" : "Create admin account"}
        </h1>
        <p className="mt-2 text-sm text-[color:var(--muted-2)]">
          {mode === "signin" ? "Access the portfolio editor." : "The first account created becomes the admin."}
        </p>

        <button onClick={onGoogle}
          className="mt-8 flex w-full items-center justify-center gap-3 rounded-xl border border-[color:var(--hairline)] bg-[color:var(--card)] px-4 py-3 text-sm font-medium transition-colors hover:border-[color:var(--ember)]">
          Continue with Google
        </button>

        <div className="my-6 flex items-center gap-3 text-xs uppercase tracking-[0.3em] text-[color:var(--muted-2)]">
          <span className="h-px flex-1 bg-[color:var(--hairline)]" /> or <span className="h-px flex-1 bg-[color:var(--hairline)]" />
        </div>

        <form onSubmit={onSubmit} className="space-y-4">
          <label className="block">
            <span className="text-xs uppercase tracking-[0.25em] text-[color:var(--muted-2)]">Email</span>
            <input type="email" required value={email} onChange={(e) => setEmail(e.target.value)}
              className="mt-2 w-full rounded-xl border border-[color:var(--hairline)] bg-[color:var(--card)] px-4 py-3 text-sm outline-none focus:border-[color:var(--ember)]" />
          </label>
          <label className="block">
            <span className="text-xs uppercase tracking-[0.25em] text-[color:var(--muted-2)]">Password</span>
            <input type="password" required minLength={6} value={password} onChange={(e) => setPassword(e.target.value)}
              className="mt-2 w-full rounded-xl border border-[color:var(--hairline)] bg-[color:var(--card)] px-4 py-3 text-sm outline-none focus:border-[color:var(--ember)]" />
          </label>
          <button type="submit" disabled={loading}
            className="w-full rounded-xl bg-[color:var(--ember)] px-4 py-3 text-sm font-semibold text-black transition-colors hover:bg-[color:var(--ember-hi)] disabled:opacity-60">
            {loading ? "Please wait…" : mode === "signin" ? "Sign in" : "Create account"}
          </button>
        </form>

        {msg && <div className="mt-4 rounded-lg border border-[color:var(--hairline)] bg-[color:var(--card)] p-3 text-sm text-white/90">{msg}</div>}

        <button onClick={() => setMode(mode === "signin" ? "signup" : "signin")}
          className="mt-6 text-sm text-[color:var(--muted-2)] hover:text-[color:var(--ember)]">
          {mode === "signin" ? "Need an account? Sign up" : "Already have an account? Sign in"}
        </button>
      </div>
    </div>
  );
}

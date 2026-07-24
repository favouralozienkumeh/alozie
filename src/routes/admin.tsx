import { createFileRoute, useNavigate, Link } from "@tanstack/react-router";
import { useEffect, useMemo, useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { defaultPortfolio, mergePortfolio, type PortfolioContent } from "@/data/merge";

export const Route = createFileRoute("/admin")({
  head: () => ({
    meta: [
      { title: "Portfolio admin — Nkumeh Favour Alozie" },
      { name: "description", content: "Manage portfolio content." },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: AdminPage,
});

function AdminPage() {
  const navigate = useNavigate();
  const qc = useQueryClient();
  const [userEmail, setUserEmail] = useState<string | null>(null);
  const [isAdmin, setIsAdmin] = useState<boolean | null>(null);
  const [text, setText] = useState<string>("");
  const [err, setErr] = useState<string | null>(null);
  const [ok, setOk] = useState<string | null>(null);

  useEffect(() => {
    let mounted = true;
    (async () => {
      const { data: sess } = await supabase.auth.getSession();
      if (!sess.session) { navigate({ to: "/auth", replace: true }); return; }
      if (!mounted) return;
      setUserEmail(sess.session.user.email ?? sess.session.user.id);
      const { data: role } = await supabase
        .from("user_roles")
        .select("role")
        .eq("user_id", sess.session.user.id)
        .eq("role", "admin")
        .maybeSingle();
      if (!mounted) return;
      setIsAdmin(!!role);
    })();
    return () => { mounted = false; };
  }, [navigate]);

  const { data: current } = useQuery({
    queryKey: ["admin_site_content", "portfolio"],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("site_content").select("data").eq("key", "portfolio").maybeSingle();
      if (error) throw error;
      return (data?.data ?? {}) as Partial<PortfolioContent>;
    },
    enabled: isAdmin === true,
  });

  useEffect(() => {
    if (current !== undefined && !text) {
      const initial = current && Object.keys(current).length > 0 ? current : defaultPortfolio;
      setText(JSON.stringify(initial, null, 2));
    }
  }, [current, text]);

  const preview = useMemo<PortfolioContent | null>(() => {
    try { return mergePortfolio(defaultPortfolio, JSON.parse(text || "{}")); }
    catch { return null; }
  }, [text]);

  const save = useMutation({
    mutationFn: async (payload: unknown) => {
      const { error } = await supabase
        .from("site_content")
        .upsert({ key: "portfolio", data: payload as any }, { onConflict: "key" });
      if (error) throw error;
    },
    onSuccess: () => {
      setOk("Saved. Public site will refresh within 30s.");
      setErr(null);
      qc.invalidateQueries({ queryKey: ["site_content", "portfolio"] });
    },
    onError: (e: any) => { setErr(e.message ?? "Save failed"); setOk(null); },
  });

  const onSave = () => {
    setErr(null); setOk(null);
    try {
      const parsed = JSON.parse(text);
      save.mutate(parsed);
    } catch (e: any) { setErr("Invalid JSON: " + e.message); }
  };

  const onReset = () => {
    if (!confirm("Reset editor to default content? This does not save.")) return;
    setText(JSON.stringify(defaultPortfolio, null, 2));
  };

  const onSignOut = async () => {
    await supabase.auth.signOut();
    navigate({ to: "/auth", replace: true });
  };

  if (isAdmin === null) {
    return <div className="min-h-screen bg-background p-10 text-white">Loading…</div>;
  }

  if (!isAdmin) {
    return (
      <div className="min-h-screen bg-background p-10 text-white">
        <div className="mx-auto max-w-lg rounded-2xl border border-[color:var(--hairline)] bg-[color:var(--card)] p-8">
          <h1 className="text-2xl font-bold">Not authorized</h1>
          <p className="mt-2 text-sm text-[color:var(--muted-2)]">
            Your account ({userEmail}) does not have admin access. The first user created is
            promoted to admin automatically.
          </p>
          <div className="mt-6 flex gap-3">
            <Link to="/" className="rounded-full border border-[color:var(--hairline)] px-4 py-2 text-sm">Back to site</Link>
            <button onClick={onSignOut} className="rounded-full bg-[color:var(--ember)] px-4 py-2 text-sm font-semibold text-black">Sign out</button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background text-white">
      <header className="sticky top-0 z-30 border-b border-[color:var(--hairline)] bg-black/60 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-6 py-4">
          <div>
            <div className="text-xs uppercase tracking-[0.3em] text-[color:var(--muted-2)]">Portfolio admin</div>
            <div className="text-sm font-semibold">{userEmail}</div>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <Link to="/" className="rounded-full border border-[color:var(--hairline)] px-4 py-2 text-sm hover:border-[color:var(--ember)]">View site</Link>
            <button onClick={onReset} className="rounded-full border border-[color:var(--hairline)] px-4 py-2 text-sm hover:border-[color:var(--ember)]">Reset to default</button>
            <button onClick={onSave} disabled={save.isPending || !preview}
              className="rounded-full bg-[color:var(--ember)] px-4 py-2 text-sm font-semibold text-black hover:bg-[color:var(--ember-hi)] disabled:opacity-60">
              {save.isPending ? "Saving…" : "Save changes"}
            </button>
            <button onClick={onSignOut} className="rounded-full border border-[color:var(--hairline)] px-4 py-2 text-sm hover:border-[color:var(--ember)]">Sign out</button>
          </div>
        </div>
        {(err || ok) && (
          <div className="mx-auto max-w-7xl px-6 pb-3">
            {err && <div className="rounded-lg border border-red-500/40 bg-red-500/10 p-3 text-sm text-red-200">{err}</div>}
            {ok && <div className="rounded-lg border border-emerald-500/40 bg-emerald-500/10 p-3 text-sm text-emerald-200">{ok}</div>}
          </div>
        )}
      </header>

      <main className="mx-auto max-w-7xl px-6 py-8">
        <div className="mb-4 rounded-xl border border-[color:var(--hairline)] bg-[color:var(--card)] p-4 text-sm text-[color:var(--muted-2)]">
          Edit the JSON below to change any section — hero, about, services, projects, skills,
          testimonials, blog, resume, contact, and footer. Unknown or missing keys fall back to
          the defaults. Icon names come from Lucide (e.g. <code className="text-white/80">Target</code>,{" "}
          <code className="text-white/80">Workflow</code>, <code className="text-white/80">BarChart3</code>).
        </div>

        <div className="grid gap-4 lg:grid-cols-[1fr_1fr]">
          <div>
            <label className="text-xs uppercase tracking-[0.25em] text-[color:var(--muted-2)]">Content (JSON)</label>
            <textarea value={text} onChange={(e) => setText(e.target.value)} spellCheck={false}
              className="mt-2 h-[70vh] w-full rounded-xl border border-[color:var(--hairline)] bg-[color:var(--card)] p-4 font-mono text-xs leading-relaxed outline-none focus:border-[color:var(--ember)]" />
          </div>
          <div>
            <label className="text-xs uppercase tracking-[0.25em] text-[color:var(--muted-2)]">Merged preview</label>
            <pre className="mt-2 h-[70vh] overflow-auto rounded-xl border border-[color:var(--hairline)] bg-[color:var(--card)] p-4 font-mono text-xs leading-relaxed">
              {preview ? JSON.stringify(preview, null, 2) : "Invalid JSON — fix errors to preview."}
            </pre>
          </div>
        </div>
      </main>
    </div>
  );
}

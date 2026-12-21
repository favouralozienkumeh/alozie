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
  const [cvFile, setCvFile] = useState<File | null>(null);
  const [cvUploading, setCvUploading] = useState(false);
  const [contactEmailInput, setContactEmailInput] = useState("");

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
      setContactEmailInput(initial?.contact?.email ?? "");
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

  const applyResumeUrl = (nextUrl: string) => {
    const parsed = JSON.parse(text || "{}");
    const updated = {
      ...parsed,
      contact: {
        ...(parsed.contact ?? {}),
        resumeUrl: nextUrl,
      },
    };
    setText(JSON.stringify(updated, null, 2));
    save.mutate(updated);
  };

  const onUploadCv = async () => {
    if (!cvFile) return;
    setErr(null);
    setOk(null);
    setCvUploading(true);
    try {
      const path = "cv/favour-alozie-nkumeh-cv.pdf";
      const { error: uploadError } = await supabase.storage
        .from("portfolio-assets")
        .upload(path, cvFile, { upsert: true, contentType: cvFile.type || "application/pdf" });
      if (uploadError) throw uploadError;

      const { data: pub } = supabase.storage.from("portfolio-assets").getPublicUrl(path);
      const urlWithVersion = `${pub.publicUrl}?v=${Date.now()}`;
      applyResumeUrl(urlWithVersion);
      setCvFile(null);
      setOk("CV uploaded and set as active download link.");
    } catch (e: any) {
      setErr(
        (e?.message ?? "CV upload failed.") +
          " Make sure the 'portfolio-assets' storage bucket migration has been applied in Supabase.",
      );
    } finally {
      setCvUploading(false);
    }
  };

  const onSaveContactEmail = () => {
    setErr(null);
    setOk(null);
    try {
      const parsed = JSON.parse(text || "{}");
      const updated = {
        ...parsed,
        contact: {
          ...(parsed.contact ?? {}),
          email: contactEmailInput.trim(),
        },
      };
      setText(JSON.stringify(updated, null, 2));
      save.mutate(updated);
      setOk(
        contactEmailInput.trim()
          ? `Contact email updated to ${contactEmailInput.trim()}. Contact form enquiries will route there when RESEND_API_KEY is set.`
          : "Contact email cleared.",
      );
    } catch (e: any) {
      setErr("Invalid JSON: " + e.message);
    }
  };

  const onClearCv = () => {
    setErr(null);
    setOk(null);
    try {
      applyResumeUrl("");
      setOk("Cleared custom CV URL. Download My CV now opens the built-in printable CV.");
    } catch (e: any) {
      setErr("Invalid JSON: " + e.message);
    }
  };

  if (isAdmin === null) {
    return <div className="min-h-screen bg-[#0B132B] p-10 text-white">Loading…</div>;
  }

  if (!isAdmin) {
    return (
      <div className="min-h-screen bg-[#0B132B] p-10 text-white">
        <div className="mx-auto max-w-lg rounded-2xl border border-white/15 bg-[#162038] p-8">
          <h1 className="text-2xl font-bold">Not authorized</h1>
          <p className="mt-2 text-sm text-slate-300">
            Your account ({userEmail}) does not have admin access. The first user created is
            promoted to admin automatically.
          </p>
          <div className="mt-6 flex gap-3">
            <Link to="/" className="rounded-full border border-white/15 px-4 py-2 text-sm">Back to site</Link>
            <button onClick={onSignOut} className="rounded-full bg-[#C9A227] px-4 py-2 text-sm font-semibold text-[#0B132B]">Sign out</button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#0B132B] text-white">
      <header className="sticky top-0 z-30 border-b border-white/15 bg-[#080E20]/80 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-6 py-4">
          <div>
            <div className="text-xs uppercase tracking-[0.3em] text-slate-400">Portfolio admin</div>
            <div className="text-sm font-semibold">{userEmail}</div>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <Link to="/" className="rounded-full border border-white/15 px-4 py-2 text-sm hover:border-[#C9A227]">View site</Link>
            <button onClick={onReset} className="rounded-full border border-white/15 px-4 py-2 text-sm hover:border-[#C9A227]">Reset to default</button>
            <button onClick={onSave} disabled={save.isPending || !preview}
              className="rounded-full bg-[#C9A227] px-4 py-2 text-sm font-semibold text-[#0B132B] hover:bg-[#D8B23A] disabled:opacity-60">
              {save.isPending ? "Saving…" : "Save changes"}
            </button>
            <button onClick={onSignOut} className="rounded-full border border-white/15 px-4 py-2 text-sm hover:border-[#C9A227]">Sign out</button>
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
        <section className="mb-6 rounded-xl border border-white/15 bg-[#162038] p-5">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div>
              <div className="text-xs uppercase tracking-[0.25em] text-[#C9A227]">Enquiry Inbox Email (Resend)</div>
              <h2 className="mt-1 text-base font-bold text-white">Where Contact Form Messages Go</h2>
              <p className="mt-1 text-xs text-slate-300">
                Any email saved here receives enquiries from your portfolio Contact form (with Reply-To set to the sender).
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-2.5">
              <input
                type="email"
                value={contactEmailInput}
                onChange={(e) => setContactEmailInput(e.target.value)}
                placeholder="you@yourdomain.com"
                className="w-64 rounded-lg border border-white/15 bg-[#0B132B] px-3 py-2 text-xs text-white placeholder:text-slate-500 focus:border-[#C9A227] focus:outline-none"
              />
              <button
                type="button"
                onClick={onSaveContactEmail}
                disabled={!preview || save.isPending}
                className="rounded-lg bg-[#C9A227] px-4 py-2 text-xs font-semibold text-[#0B132B] hover:bg-[#D8B23A] disabled:opacity-50"
              >
                Save Email
              </button>
            </div>
          </div>
        </section>

        <section className="mb-6 rounded-xl border border-white/15 bg-[#162038] p-5">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div>
              <div className="text-xs uppercase tracking-[0.25em] text-[#C9A227]">CV / Resume Management</div>
              <h2 className="mt-1 text-base font-bold text-white">Upload or Replace Your CV (PDF)</h2>
              <p className="mt-1 text-xs text-slate-300">
                {preview?.contact?.resumeUrl ? (
                  <>
                    Active CV:{" "}
                    <a
                      href={preview.contact.resumeUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[#E5C158] underline"
                    >
                      {preview.contact.resumeUrl}
                    </a>
                  </>
                ) : (
                  "No PDF uploaded yet — clicking Download My CV on the site currently opens the printable CV modal."
                )}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              <input
                type="file"
                accept=".pdf,application/pdf"
                onChange={(e) => setCvFile(e.target.files?.[0] ?? null)}
                className="text-xs text-slate-300 file:mr-3 file:rounded-lg file:border-0 file:bg-white/10 file:px-3 file:py-2 file:text-xs file:font-semibold file:text-white hover:file:bg-white/20"
              />
              <button
                type="button"
                onClick={onUploadCv}
                disabled={!cvFile || cvUploading || !preview}
                className="rounded-lg bg-[#C9A227] px-4 py-2 text-xs font-semibold text-[#0B132B] hover:bg-[#D8B23A] disabled:opacity-50"
              >
                {cvUploading ? "Uploading…" : "Upload & Activate CV"}
              </button>
              {preview?.contact?.resumeUrl && (
                <button
                  type="button"
                  onClick={onClearCv}
                  className="rounded-lg border border-white/15 px-3 py-2 text-xs font-medium text-slate-300 hover:border-red-400/50 hover:text-red-200"
                >
                  Clear CV
                </button>
              )}
            </div>
          </div>
        </section>

        <div className="mb-4 rounded-xl border border-white/15 bg-[#162038] p-4 text-sm text-slate-300">
          Edit the JSON below to change any section — hero, about, services, experience, projects, leadership, skills, education, values, insights, recognition, contact, and footer. Unknown or missing keys fall back to the defaults.
        </div>

        <div className="grid gap-4 lg:grid-cols-[1fr_1fr]">
          <div>
            <label className="text-xs uppercase tracking-[0.25em] text-slate-400">Content (JSON)</label>
            <textarea value={text} onChange={(e) => setText(e.target.value)} spellCheck={false}
              className="mt-2 h-[70vh] w-full rounded-xl border border-white/15 bg-[#162038] p-4 font-mono text-xs leading-relaxed outline-none focus:border-[#C9A227]" />
          </div>
          <div>
            <label className="text-xs uppercase tracking-[0.25em] text-slate-400">Merged preview</label>
            <pre className="mt-2 h-[70vh] overflow-auto rounded-xl border border-white/15 bg-[#162038] p-4 font-mono text-xs leading-relaxed">
              {preview ? JSON.stringify(preview, null, 2) : "Invalid JSON — fix errors to preview."}
            </pre>
          </div>
        </div>
      </main>
    </div>
  );
}

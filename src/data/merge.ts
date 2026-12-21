import type { PortfolioContent } from "@/data/portfolio";
import { defaultPortfolio } from "@/data/portfolio";

// Deep-merge DB overrides on top of defaults, so partial edits are safe.
// Arrays and primitives are replaced whole; plain objects are merged key-by-key.
function isPlainObject(v: unknown): v is Record<string, unknown> {
  return typeof v === "object" && v !== null && !Array.isArray(v);
}

export function mergePortfolio(
  base: PortfolioContent,
  override: unknown,
): PortfolioContent {
  if (!isPlainObject(override)) return base;
  const out: any = Array.isArray(base) ? [...(base as any)] : { ...(base as any) };
  for (const [k, v] of Object.entries(override)) {
    const b = (base as any)[k];
    if (isPlainObject(b) && isPlainObject(v)) {
      out[k] = mergePortfolio(b as any, v);
    } else if (v !== undefined) {
      out[k] = v;
    }
  }
  return out as PortfolioContent;
}

export { defaultPortfolio };
export type { PortfolioContent, InsightItem, ProjectCaseStudy } from "@/data/portfolio";

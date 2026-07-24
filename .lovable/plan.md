## Goal
Make every piece of content on the portfolio editable through a private admin page you log in to.

## Approach

**1. Extract all page content into a single structured data file**
- Create `src/data/portfolio.ts` containing every string, list, project, testimonial, stat, skill, blog card, etc. as one typed `PortfolioContent` object.
- Refactor `src/routes/index.tsx` to render from this object instead of hardcoded JSX (no visual changes).

**2. Enable Lovable Cloud (backend) for persistence + auth**
- Turn on Cloud so we have a database and email/password login.
- Table `site_content` with one row holding the full portfolio JSON (matches the `PortfolioContent` shape).
- Table `user_roles` + `has_role()` function so only admins can edit (standard secure pattern).
- Seed the row with the current content from `portfolio.ts` as defaults.

**3. Public homepage `/`**
- Loads content from `site_content` on the server (fast, SEO-friendly).
- Falls back to the `portfolio.ts` defaults if the DB row is missing.

**4. Admin area (login-protected)**
- `/auth` — email + password sign in page.
- `/admin` — protected page (only visible to users with the `admin` role).
- Editing UI: structured forms per section (Hero, About, Stats, Skills, Projects, Testimonials, Blog, Contact, etc.) with add/remove/reorder for list items. Save writes back to `site_content`.
- First signup path: I'll grant admin role to your account after you sign up (one-time SQL via the admin tool).

## Not included
- No public sign-up UI on the homepage — only you log in.
- No image uploads in v1 (image URLs are text fields); we can add upload later if you want.

## After you approve
I'll enable Cloud, then ship everything above in one pass and tell you exactly how to sign up + get admin access.
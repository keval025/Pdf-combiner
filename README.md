# Bass Carpentry website

Website for **Bass Carpentry** (Austin, Texas), built with Next.js, Tailwind CSS and Supabase.
There is no login and no admin panel. You manage content in the **Supabase dashboard**.

> No Supabase yet? The site still runs. Until you connect it, it shows built-in sample content,
> and the forms will say "something went wrong". Follow the steps below to switch everything on.

---

## Before you start: what to install

1. **Node.js 20.9 or newer** (download the "LTS" version from nodejs.org).
2. A free account on **Supabase** (supabase.com), **GitHub** (github.com) and **Vercel** (vercel.com).
3. Optional: a free account on **Resend** (resend.com) for email notifications.

---

## Step 1: Create a Supabase project and get your keys

1. Go to supabase.com, sign in and click **New project**. Pick a name (e.g. `bass-carpentry`), set a database password (save it somewhere), choose the region closest to Texas, and click **Create**. Wait a minute or two.
2. In the left menu open **Project Settings → API** (or **Connect**).
3. Copy two values, you will need them soon:
   - **Project URL** (looks like `https://abcdxyz.supabase.co`)
   - **anon public** key (a long string). **Only use the anon key.** Never use or share the `service_role` key.

## Step 2: Create the database (run the migrations and seed)

The easiest way is the SQL Editor. Do these **in order**, each in a new query:

1. In Supabase click **SQL Editor → New query**.
2. Open `supabase/migrations/0001_create_tables.sql` from this project, copy everything, paste it in, press **Run**.
3. Repeat for `supabase/migrations/0002_row_level_security.sql` (privacy rules).
4. Repeat for `supabase/migrations/0003_storage.sql` (image buckets).
5. Optional but recommended: run `supabase/seed.sql` to add sample services, 6 sample projects and 3 sample reviews so the site isn't empty.
   Delete the samples (see Step 5) once you have real content. The sample reviews are marked "SAMPLE".

You should now see four tables under **Table Editor** and two buckets (`project-images`, `quote-uploads`) under **Storage**.

> Prefer the command line? Install the Supabase CLI, run `supabase link`, then `supabase db push` and run `seed.sql` in the SQL editor.

## Step 3: Run the website on your computer

```bash
npm install
cp .env.example .env.local
```

Open `.env.local` in a text editor and fill it in:

| Variable | What to put |
| --- | --- |
| `NEXT_PUBLIC_SUPABASE_URL` | Your Project URL from Step 1 |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Your **anon public** key from Step 1 |
| `OWNER_EMAIL` | The email address that should receive notifications |
| `RESEND_API_KEY` | Optional. Leave blank to turn email notifications off |
| `NEXT_PUBLIC_SITE_URL` | Your live address once you have one, e.g. `https://basscarpentry.com` |

Then start it:

```bash
npm run dev
```

Open http://localhost:3000. Test the quote form, then check **Table Editor → quote_requests** in Supabase for your test entry.

### Fill in your business details

Open `src/lib/site.ts` and replace everything marked `[FILL IN]`: phone number (three formats), email, years of experience and business hours.
Search the project for `FILL IN` to find them all.

## Step 4: Put it online with GitHub and Vercel

1. Push this project to GitHub (you can use the repository it already lives in).
2. On vercel.com click **Add New → Project**, pick the GitHub repository, and keep the default settings (it detects Next.js automatically).
3. Before clicking Deploy, open **Environment Variables** and add the same variables as in `.env.local` (`NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`, `OWNER_EMAIL`, optionally `RESEND_API_KEY`, and `NEXT_PUBLIC_SITE_URL`).
4. Click **Deploy**. When it finishes you get a live link.
5. To use your own domain: Vercel project **Settings → Domains**. Then set `NEXT_PUBLIC_SITE_URL` to that domain and redeploy.

Changes you make in Supabase appear on the site within about a minute.

### Email notifications (optional)

Create a Resend account and an API key, then add `RESEND_API_KEY` and `OWNER_EMAIL`. Emails are sent for every new quote request and review.
By default they are sent from Resend's test address, which can only deliver to the email you signed up to Resend with. To send from your own domain, verify it in Resend and change the `from:` address in `src/lib/email.ts`.
If `RESEND_API_KEY` is empty, notifications are skipped silently.

---

## Step 5: How the owner manages the site (Supabase dashboard)

Everything below happens at supabase.com → your project.

**Add or edit a project (Portfolio)**
1. Go to **Storage → project-images** and **Upload file**. Click the uploaded file, then **Get URL** / copy the public URL.
2. Go to **Table Editor → projects → Insert row**. Fill in `title`, `description`, `category` (e.g. Kitchens, Furniture, Decks; the filter buttons are built from these), paste the image URL into `cover_image_url`, and put more photo URLs into `images`. Set `is_featured` to true to show it on the Home page. Save.
3. To change or remove a project, click the row to edit it, or delete it.

**Add or edit a service**
- **Table Editor → services**. Edit `title`, `description`, `image_url` (a URL from Storage, as above) and `sort_order` (smaller numbers show first). Untick `is_active` to hide one. `slug` is a short lowercase name with dashes, like `custom-furniture`.

**Approve a customer review**
- **Table Editor → testimonials**. New reviews arrive with `is_approved = false` and are hidden. Read it, and if you're happy set `is_approved` to **true**. Delete the row to reject it.

**View and track quote requests**
- **Table Editor → quote_requests**. Newest requests appear at the top (sort by `created_at`). Change `status` as you go (`new`, `contacted`, `quoted`, `won`, `lost`, `archived`) and use `notes` for your own comments.
- Customer photos are in **Storage → quote-uploads**. The `photo_urls` column shows the file path of each one (for example `quote-uploads/<id>/1.jpg`). Open that folder in Storage to view it. These files are private to you.

**Delete the sample content** before launch: in `testimonials` delete the three "Sample Customer" rows, and replace the sample projects/services with your own.

---

## Security and privacy design

- The website only ever uses Supabase's public **anon** key. The service role key is never used.
- Row Level Security: visitors can read active services, all projects and approved reviews. They can add quote requests and reviews, but cannot read, change or delete them. Reviews can only be inserted as unapproved.
- Forms are validated with Zod in the browser and again on the server, include a hidden honeypot field and a simple rate limit (5 quotes and 3 reviews per hour per visitor), and photos are limited to 5 images, 5MB each, checked by real file type.
- The rate limit is kept in memory, so it is "best effort" on Vercel. It stops casual spam, but it isn't a hard guarantee. If spam ever becomes a problem, add a CAPTCHA such as Cloudflare Turnstile.

## Project layout

```
supabase/migrations/   SQL: tables, security rules, storage buckets
supabase/seed.sql      sample data
src/lib/site.ts        business details (phone, email, hours...)
src/app/               pages (home, services, portfolio, about, testimonials, contact, 404)
src/app/actions.ts     server actions: quote + review forms
src/components/        header, footer, gallery, lightbox, forms...
```

## Useful commands

| Command | What it does |
| --- | --- |
| `npm run dev` | Run locally at http://localhost:3000 |
| `npm run build` | Production build (also type-checks) |
| `npm run start` | Serve the production build |
| `npm run lint` | Check code quality |

## About the placeholder photos

Photos come from Unsplash and are only stand-ins. Upload your own to Supabase Storage and update the `image_url` / `cover_image_url` / `images` values (Step 5). Photos for the About page and Home hero live in `src/lib/images.ts`; replace those URLs with your own to change them.

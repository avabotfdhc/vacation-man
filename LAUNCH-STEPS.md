# thevacationman.com — steps left to go live

## 1. Make the empty GitHub repo (1 minute)
On github.com, create an empty repo named **kmdudgeon/vacation-man** (no README). Then tell Claude "repo is ready"; it pushes the code and connects it to Vercel.

## 2. Vercel
The Vercel connection Claude has can't create new projects in the team (it gets "forbidden"). Either:
- Import the repo yourself: vercel.com → Add New → Project → pick **kmdudgeon/vacation-man** → name it **thevacationman** → Deploy. Then Project → Analytics → Enable. Or
- Give the connector permission to create projects, and Claude does it all.

Then in Project → Settings → Domains, add:
- `thevacationman.com` (main)
- `www.thevacationman.com` → Redirect to `thevacationman.com` (308)
- `vacationmanllc.com` → Redirect to `thevacationman.com` (308)
- `www.vacationmanllc.com` → Redirect to `thevacationman.com` (308)

## 3. GoDaddy DNS (do this for both domains)
GoDaddy → My Products → the domain → DNS → DNS Records.

**thevacationman.com**
1. Delete the two parking **A** records for `@` (15.197.148.33 and 3.33.130.190). Also delete any "Forwarding".
2. Add **A** record: Name `@`, Value `76.76.21.21`, TTL 1 hour.
3. Edit/add **CNAME**: Name `www`, Value `cname.vercel-dns.com`, TTL 1 hour.

**vacationmanllc.com**
1. Delete the two parking **A** records for `@` (15.197.148.33 and 3.33.130.190).
2. Add **A** record: Name `@`, Value `76.76.21.21`.
3. Change the **CNAME** `www` (now points to `vacationmanllc.com`) to Value `cname.vercel-dns.com`.

Changes usually work within an hour.

## 4. Supabase (form storage)
The database change creating `vm_subscribers` and `vm_inquiries` asked for approval and timed out. Approve it when Claude asks again, or paste `supabase/migrations/0001_vm_init.sql` into Supabase → SQL Editor → Run. It only creates new `vm_` tables; nothing else is touched.

## 5. Google Search Console
1. search.google.com/search-console → Add property → **Domain** → `thevacationman.com`.
2. Copy the TXT record it gives you. In GoDaddy DNS for thevacationman.com add **TXT**, Name `@`, Value = that text. Click Verify.
3. Sitemaps → submit `https://thevacationman.com/sitemap.xml`.

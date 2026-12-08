# Setup checklist
1. Create a free project at supabase.com.
2. SQL Editor > paste all of schema.sql > Run.
3. Project Settings > API: copy the Project URL and the anon public key.
4. Paste both into the top of supabase.js. (Never use the service_role key.)
5. Open index.html in a browser and submit a test form. Check Table Editor for the row.
6. Put all files in one GitHub repo, then on vercel.com choose Add New > Project, import it, and click Deploy (no build settings needed).
7. Add your domain in Vercel > Settings > Domains.
8. Replace the placeholder contact details and check every link in References.

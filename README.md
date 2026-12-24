# Team 29 To-Do List - Warm Up Exercise

Live URL: https://ugochukwuogu995-oss-team29-todo-war.vercel.app
Repository: https://github.com/ugochukwuogu995-oss/team29-todo-warmup
Team: Team 29 - ATF IA Challenge

## What Was Built
To-do list web app with user accounts. Users can sign up, log in, and log out. Session persists after refresh. Signed-out visitors are blocked and redirected to login. Clear error messages are shown for empty fields, wrong password, short password, and duplicate account.

Users can create, rename, and delete lists, with confirmation before delete. Only their own lists are visible. Each list shows open item count.

Inside a list, users can add, edit, and delete items, and mark items done or not done. Done items are struck through and moved to the bottom. Data is stored on the server in Supabase, so the same data appears across devices. Data isolation is enforced with Row Level Security so one user cannot see another user's data.

Stretch features: due dates with overdue highlighting, filter All / Open / Done, and clear completed items.

## Stack and Hosting
- Frontend: Next.js 16, React, TypeScript, Tailwind CSS
- Backend / Database: Supabase Auth and PostgreSQL
- Hosting: Vercel, HTTPS, team team29-hatchsense
- Source control: 【entity-GitHub¦canonical_name=GitHub】

Passwords are hashed by Supabase Auth and never stored in plain text. Secrets are kept in environment variables, never committed to 【entity-GitHub¦canonical_name=GitHub】. Row Level Security policies use auth.uid() = user_id on lists and items tables.

## How to Run Locally
1. Clone the repository:
   git clone https://github.com/ugochukwuogu995-oss/team29-todo-warmup.git
2. Go into the folder:
   cd team29-todo-warmup
3. Install dependencies:
   npm install
4. Create a Supabase project. In SQL Editor, create lists and items tables with id, user_id, name/text, done, due_date, created_at, enable Row Level Security, and add policies so authenticated users can select, insert, update, and delete only rows where auth.uid() = user_id. Grant select, insert, update, delete to authenticated role.
5. In Supabase Authentication, enable Email provider. For demo, turn off Confirm email so test accounts can log in immediately.
6. Create a file named .env.local in the project root, next to package.json, with:
   NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
   NEXT_PUBLIC_SUPABASE_ANON_KEY=your-publishable-or-anon-key
   Never commit .env.local and never use the secret key in frontend code.
7. Run the app:
   npm run dev
8. Open http://localhost:3000

## Deployment
The app is deployed on Vercel from the main branch of this GitHub repository. In Vercel project settings, add NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY as Config environment variables for Production, then redeploy. Pushing to main triggers a new production deployment.

## Test Account
Email: judge@test.com
Password: Judge123!
This disposable account contains Judge Test List with a mix of completed and open items.

## Known Issues
- Email confirmation is turned off for demo purposes, so signup logs in immediately.
- No password reset, Google sign-in, list sharing, or collaboration yet.
- Rename and edit use browser prompt dialogs for simplicity.
- Free Supabase projects may pause after inactivity and need to be restored in the Supabase dashboard.
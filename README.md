# Portfolio Backend Setup (MySQL)

Your contact form now saves every submission straight into MySQL —
the same database you already manage in Workbench.

## 1. Create the database and table
Open MySQL Workbench, connect to your local instance, open a new SQL
tab, paste in the contents of `schema.sql`, and click Execute (the
lightning bolt icon). This creates a `portfolio_db` database with a
`contacts` table.

## 2. Install Node.js
Download from https://nodejs.org (LTS version). Check it worked:
```
node -v
npm -v
```

## 3. Install dependencies
In this folder, run:
```
npm install
```

## 4. Configure your connection
Copy `.env.example` to `.env`:
```
cp .env.example .env
```
Edit `.env`:
- `DB_HOST` — usually `localhost`
- `DB_PORT` — usually `3306`
- `DB_USER` — usually `root`
- `DB_PASSWORD` — your MySQL root password (same one Workbench asks for)
- `DB_NAME` — leave as `portfolio_db` unless you changed it in schema.sql
- `ADMIN_PASSWORD` — make up your own secret for viewing submissions

## 5. Run it
```
npm start
```
Then open:
- **Your site:** http://localhost:3000/adhi.html
- **Submissions dashboard:** http://localhost:3000/admin?key=YOUR_ADMIN_PASSWORD

## 6. View submissions directly in Workbench
Anytime, run this in a Workbench SQL tab:
```sql
USE portfolio_db;
SELECT * FROM contacts ORDER BY created_at DESC;
```
Every person who fills out your contact form (name, email, phone,
subject, message, timestamp) shows up there instantly — same data,
whether you check it in Workbench or on the `/admin` dashboard.

## 7. Put it online later
A static host (like GitHub Pages) can't run this Node backend. When
you're ready to make the live form work for real visitors, you'll
need Node hosting (Render.com or Railway.app are easy free options)
plus a MySQL database it can reach — most hosts include one, or you
can use a free-tier hosted MySQL like PlanetScale. Ask me when you
get there and I'll walk you through pointing the `.env` at it.

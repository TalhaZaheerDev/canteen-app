# Canteen Orders (PERN + Clean Architecture)

## 1. Install (once)
1. Node.js, LTS version: https://nodejs.org
2. PostgreSQL: https://www.postgresql.org/download/
   - During setup it asks for a password for the user `postgres`. WRITE IT DOWN.
   - Keep port 5432.
3. VS Code: https://code.visualstudio.com

Check in a new terminal:  node -v

## 2. Open the project
Unzip, then in VS Code: File > Open Folder > canteen-app

## 3. Start the backend (Terminal 1)
    cd server
    npm install
    copy .env.example .env        (Mac/Linux: cp .env.example .env)

Open server/.env and replace your_password_here with your PostgreSQL password.

    npm run db:setup              (once: creates database and table)
    npm run dev

Check: http://localhost:4000/api/orders shows []

## 4. Start the frontend (Terminal 2, keep Terminal 1 running)
    cd client
    npm install
    npm run dev

Open http://localhost:5173

## Next time
Only run `npm run dev` in both folders. Stop with Ctrl + C.

## Demo: swap the database
In server/src/main.js comment the Postgres line, uncomment the memory line, save.
The server restarts itself. Refresh the page. Switch back to get your saved orders.

## Tests (no database needed)
    cd server
    npm test

## How a request travels
React > routes > controller > use case (checks domain rules) > repository > PostgreSQL

## Common problems
| Message | Fix |
|---|---|
| password authentication failed | Wrong PGPASSWORD in server/.env |
| ECONNREFUSED ...5432 | PostgreSQL is not running (Windows: Services > postgresql > Start) |
| npm.ps1 cannot be loaded | In VS Code use a "Command Prompt" terminal instead of PowerShell |
| .env: not found | You skipped the copy step, or you are not inside server |
| EADDRINUSE 4000 | Backend is already running in another terminal |
| Page says cannot reach the server | Start the backend |

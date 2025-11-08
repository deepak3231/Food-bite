# Food Bite (React + Node)

This recreates the existing static site using React (client) and Node/Express (server).

Directory:
- server: Express server serving `/api`, `/picture` from parent `picture`, and React build.
- client: React SPA with routes: `/`, `/menu`, `/order`, `/contact`.

Dev scripts (run from `mine2`):
1. Install dependencies:
   - `npm install` (root)
   - `npm --workspace client install`
2. Start dev:
   - `npm run dev`
   - Client on `http://localhost:3000` (proxies `/api` and `/picture` to server)
   - Server on `http://localhost:3001`
3. Build and serve production:
   - `npm run build`
   - `npm start`
   - Open `http://localhost:3001`

Assets:
- Uses existing images from `../picture` via `/picture/...` URLs.



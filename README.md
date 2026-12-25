# Inventory Management System

An inventory management system in early development.

## PERN architecture

```text
React (Vite) → Express.js (Node.js) → Prisma ORM → PostgreSQL
```

React renders the frontend, and Vite provides the development server and build tools.
Express.js runs on Node.js and will use Prisma ORM to read and write inventory data in PostgreSQL.

## Implemented

- The React page displays “Inventory Management System” and “Frontend is running successfully”.
- The Express server listens on port 5000. `GET /` returns `Inventory API is running`.

The two applications run independently. The frontend message is static and does
not check API or database connectivity.

## Planned

- Configure PostgreSQL, define the Prisma schema, and connect Express to the database.
- Connect the React frontend to the Express API.
- Add product management and stock tracking.

## Project structure

The frontend and backend are separate npm packages. Installed dependencies are omitted below.

```text
inventory-management-system/
├── .gitignore
├── README.md
├── client/
│   ├── public/
│   ├── src/
│   │   ├── assets/
│   │   ├── App.jsx
│   │   ├── index.css
│   │   └── main.jsx
│   ├── .gitignore
│   ├── README.md
│   ├── eslint.config.js
│   ├── index.html
│   ├── package-lock.json
│   ├── package.json
│   └── vite.config.js
└── server/
    ├── src/
    │   └── server.js
    ├── package-lock.json
    └── package.json
```

## Run locally

Install Node.js and npm. Open two terminals in the repository root.
Run `npm ci` once per package on a fresh checkout. The current application
does not require a database to start.

### Backend — terminal 1

```sh
cd server
npm ci
npm run dev
```

Open [http://localhost:5000/](http://localhost:5000/) to check the API response.
The development script uses Nodemon to restart the server when files change.
Use `npm start` for a single run without automatic restarts.

### Frontend — terminal 2

```sh
cd client
npm ci
npm run dev
```

Open the local URL printed by Vite to view the welcome page.

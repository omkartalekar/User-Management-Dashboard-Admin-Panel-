# User Management Dashboard

A simple admin panel for managing users with authentication, CRUD operations, and a clean responsive UI.

## Folder Structure

```
ReactJS_Task/
├── public/
│   └── vite.svg
├── src/
│   ├── assets/
│   ├── components/
│   │   ├── Dashboard/
│   │   │   ├── index.jsx
│   │   │   └── styles.css
│   │   ├── Login/
│   │   │   ├── index.jsx
│   │   │   └── styles.css
│   │   ├── UserModal/
│   │   │   ├── index.jsx
│   │   │   └── styles.css
│   │   ├── Users/
│   │   │   ├── index.jsx
│   │   │   └── styles.css
│   │   └── ViewUserModal/
│   │       ├── index.jsx
│   │       └── styles.css
│   ├── config/
│   │   └── api.config.js
│   ├── services/
│   │   └── user/
│   │       └── index.js
│   ├── App.jsx
│   ├── App.css
│   ├── main.jsx
│   └── index.css
├── index.html
├── package.json
├── vite.config.js
├── vercel.json
└── README.md
```

## Features

- User authentication with email and password
- Protected routes with React Router
- Dashboard with sidebar navigation
- User management table with search and pagination
- Add, edit, view, and delete users
- Form validation
- Toast notifications
- Responsive design
- API integration

## Technologies Used

- React
- React Router
- Axios
- React Toastify
- Vite
- CSS

## Installation

1. Clone the repository
2. Install dependencies:
```bash
npm install
```

3. Run the development server:
```bash
npm run dev
```

4. Open http://localhost:5173 in your browser

## Build

To create a production build:
```bash
npm run build
```

## Login

Use any email and password with the following format:
- Email: valid email format (example@domain.com)
- Password: at least 6 characters with uppercase, lowercase, number, and special character

## Live Demo

https://user-management-dashboard-admin-panel-6wfymf13m.vercel.app/login

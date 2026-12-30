# Krushi Sahayak (ಕೃಷಿ ಸಹಾಯಕ)
### Smart Farmer Support & Assistance Portal

A complete, responsive, bilingual (**English & Kannada / ಕನ್ನಡ**) MERN stack web application designed to help farmers in Karnataka access reliable crop information, verified government agricultural schemes, expert assistance requests, and complaint tracking — alongside a role-based Admin Management Console.

---

## Tech Stack

| Layer | Technology |
| --- | --- |
| **Frontend** | React.js (Vite), JavaScript, React Router DOM, Axios, Bootstrap 5, Bootstrap Icons, Custom CSS |
| **Backend** | Node.js, Express.js, REST APIs, Helmet, CORS, Morgan, Express Validator |
| **Authentication** | JWT (JSON Web Tokens) + bcryptjs password hashing + Role-Based Access Control |
| **Database** | MongoDB + Mongoose |
| **API Testing** | Postman (`Krushi_Sahayak_Postman_Collection.json`) |

---

## Project Structure

```text
krushi-sahayak/
├── server/
│   ├── config/db.js                  # MongoDB connection
│   ├── controllers/                  # Business logic for each module
│   ├── middleware/                   # JWT auth, RBAC, validation, error handling
│   ├── models/                       # Mongoose schemas (User, Crop, Scheme, AssistanceRequest, Complaint)
│   ├── routes/                       # Express REST API routes
│   ├── seed/seed.js                  # Bilingual Karnataka crops, verified .gov.in schemes & demo users
│   ├── .env.example
│   ├── package.json
│   └── server.js                     # Express app entry point
├── client/
│   ├── src/
│   │   ├── components/               # Navbar, Footer, ProtectedRoute, StatusBadge, Admin managers
│   │   ├── context/                  # LanguageContext (EN/KN) & AuthContext
│   │   ├── i18n/translations.js      # Full English & Kannada UI dictionary + Karnataka districts
│   │   ├── pages/                    # Public, Farmer, and Admin pages
│   │   ├── services/api.js           # Axios instance with JWT interceptor
│   │   ├── styles/theme.css          # Accessible agritech theme
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── index.html
│   ├── package.json
│   └── vite.config.js
├── Krushi_Sahayak_Postman_Collection.json
└── README.md
```

---

## Quick Start

### 1. Configure MongoDB
Either:
- **MongoDB Atlas (recommended, free cloud tier):** Create an M0 cluster, copy the connection string, and update `MONGODB_URI` inside `server/.env`.
- **Local MongoDB:** Ensure MongoDB Community Server is running locally on `mongodb://127.0.0.1:27017/krushi_sahayak`.

### 2. Start the Backend (`server`)
```bash
cd server
npm install
# Verify server/.env has your MONGODB_URI and JWT_SECRET
npm run seed    # Seeds 8 bilingual crops, 6 verified schemes, demo users & sample records
npm run dev     # Starts API on http://localhost:5000
```

### 3. Start the Frontend (`client`)
Open a second terminal:
```bash
cd client
npm install
npm run dev     # Opens http://localhost:5173
```

---

## Demo Accounts (after running `npm run seed`)

| Role | Email | Password |
| --- | --- | --- |
| **Farmer** | `ramesh@krushisahayak.in` | `Farmer@123` |
| **Farmer 2** | `lakshmi@krushisahayak.in` | `Farmer@123` |
| **Admin** | `admin@krushisahayak.in` | `Admin@123` |

> Self-registration (`/register`) always assigns the `farmer` role. Admin access is protected by JWT role-based middleware on every admin endpoint.

---

## REST API Endpoints

| Module | Method | Endpoint | Access |
| --- | --- | --- | --- |
| Health | `GET` | `/api/health` | Public |
| Auth | `POST` | `/api/auth/register` | Public |
| Auth | `POST` | `/api/auth/login` | Public |
| Auth | `GET` | `/api/auth/me` | Authenticated |
| Auth | `PUT` | `/api/auth/profile` | Authenticated |
| Auth | `PUT` | `/api/auth/change-password` | Authenticated |
| Crops | `GET` | `/api/crops` (`?search=&category=&season=`) | Public |
| Crops | `GET` | `/api/crops/:id` | Public |
| Crops | `POST` / `PUT` / `DELETE` | `/api/crops` / `/api/crops/:id` | Admin |
| Schemes | `GET` | `/api/schemes` (`?search=&category=&level=`) | Public |
| Schemes | `POST` / `PUT` / `DELETE` | `/api/schemes` / `/api/schemes/:id` | Admin |
| Assistance | `POST` | `/api/assistance` | Farmer |
| Assistance | `GET` | `/api/assistance/my` | Farmer |
| Assistance | `GET` | `/api/assistance` | Admin |
| Assistance | `PUT` | `/api/assistance/:id/respond` | Admin |
| Assistance | `DELETE` | `/api/assistance/:id` | Owner / Admin |
| Complaints | `POST` | `/api/complaints` | Farmer |
| Complaints | `GET` | `/api/complaints/my` | Farmer |
| Complaints | `GET` | `/api/complaints` | Admin |
| Complaints | `PUT` | `/api/complaints/:id/status` | Admin |
| Complaints | `DELETE` | `/api/complaints/:id` | Owner / Admin |
| Dashboard | `GET` | `/api/dashboard/farmer` | Farmer |
| Dashboard | `GET` | `/api/dashboard/admin` | Admin |
| Users | `GET` | `/api/users/farmers` | Admin |

---

## Verified Government Portal Notice

All seeded government schemes link strictly to verified `.gov.in` portals (`pmkisan.gov.in`, `pmfby.gov.in`, `soilhealth.dac.gov.in`, `myscheme.gov.in/schemes/kcc`, `raitamitra.karnataka.gov.in`, `enam.gov.in`). Krushi Sahayak displays informational summaries only and clearly directs farmers to official portals or their nearest Raitha Samparka Kendra (RSK) for applications.

---

## Suggested 5 Code0 Activities Log (for Internship Assessment)

If documenting AI-assisted development in VS Code with Code0, you can record and independently verify these 5 focused tasks:
1. Reviewing/generating input validation rules in `server/routes/authRoutes.js` and verifying with Postman invalid-input tests.
2. Adding Kannada translations for a new crop or UI section in `client/src/i18n/translations.js` and verifying language toggle rendering.
3. Writing an API query filter test in Postman using `Krushi_Sahayak_Postman_Collection.json` (e.g., `?season=Kharif`).
4. Adding a crop recommendation helper or soil-type filter on `CropsPage.jsx` and testing search results.
5. Reviewing error handling and JWT expiration edge cases in `server/middleware/auth.js`.

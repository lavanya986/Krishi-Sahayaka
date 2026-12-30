# 🌾 Krushi Sahayak – Smart Farmer Support Portal

**A bilingual agriculture assistance platform for Karnataka farmers.**

Krushi Sahayak is a MERN stack-based web application designed to help farmers access agricultural information, government schemes, and farming assistance in one place. The application supports both English and Kannada to make agricultural information more accessible to Karnataka farmers.

---

## 1. Project Description

Farmers often face difficulties finding reliable crop information, understanding government schemes, and getting solutions to agricultural problems.

Krushi Sahayak provides a digital platform where farmers can register, log in, explore crop information, view government schemes, submit farming assistance requests, and register complaints.

The platform also provides an admin dashboard to manage farmers, crops, schemes, assistance requests, and complaints.

## 2. Features and Functionality

### Farmer Features

- Farmer registration and login.
- Secure authentication using JWT.
- English and Kannada language support.
- Farmer dashboard.
- Crop information and cultivation guidance.
- Karnataka and central government agricultural scheme information.
- Submit farming assistance requests.
- Select assistance categories, crops, and priority.
- View and track assistance request status.
- Register and track complaints.
- Manage farmer profile.

### Admin Features

- Admin login and dashboard.
- View registered farmers.
- Manage crop information.
- Manage government schemes.
- View and manage farmer assistance requests.
- View and manage complaints.
- Monitor application statistics.

### Additional Features

- Responsive user interface.
- REST API integration.
- MongoDB cloud database.
- Role-based access control.
- Password hashing for security.

## 3. Technologies Used

| Technology | Purpose |
|---|---|
| React.js | Frontend development |
| Vite | Frontend build tool |
| Bootstrap 5 | UI design and responsive styling |
| React Router | Page navigation |
| Axios | Frontend and backend communication |
| Node.js | Backend runtime |
| Express.js | Backend framework |
| MongoDB Atlas | Cloud database |
| Mongoose | Database modelling |
| JWT | User authentication |
| bcrypt | Password hashing |
| Postman | API testing |
| VS Code | Development environment |
| Git and GitHub | Version control and project hosting |

## 4. Application Architecture

Krushi Sahayak follows a three-layer architecture.

```text
             FARMER / ADMIN
                    |
                    |
             REACT FRONTEND
               (Vite)
                    |
                    |
              AXIOS REQUESTS
                    |
                    |
           NODE.JS + EXPRESS
               BACKEND
                    |
                    |
              REST APIs
                    |
                    |
              MONGOOSE
                    |
                    |
             MONGODB ATLAS
                    |
          ---------------------
          |        |          |
        Users    Crops     Schemes
          |
     Assistance Requests
          |
       Complaints
```

### Architecture Explanation

**Frontend:** React.js provides the user interface and allows farmers and administrators to interact with the application.

**Backend:** Node.js and Express.js handle API requests, authentication, business logic, and application operations.

**Database:** MongoDB Atlas stores farmer details, crop information, government schemes, assistance requests, and complaints.

**Authentication:** JWT is used to authenticate users, while bcrypt is used for password hashing.

## 5. Project Folder Structure

```text
krushi-sahayak/
│
├── client/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── services/
│   │   ├── context/
│   │   └── App.jsx
│   ├── package.json
│   └── index.html
│
├── server/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── scripts/
│   ├── server.js
│   └── package.json
│
├── Krushi_Sahayak_Postman_Collection.json
├── .gitignore
└── README.md
```

## 6. Setup and Installation Instructions

### Prerequisites

Install the following software:

- Node.js and npm
- Visual Studio Code
- MongoDB Atlas account
- Git
- Postman (for API testing)

### Step 1: Clone the Repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

Navigate to the project directory:

```bash
cd krushi-sahayak
```

### Step 2: Install Backend Dependencies

```bash
cd server
npm install
```

### Step 3: Configure Environment Variables

Create a `.env` file inside the `server` folder.

Add the following configuration:

```env
PORT=5000
NODE_ENV=development

MONGODB_URI=your_mongodb_atlas_connection_string

JWT_SECRET=your_strong_secret_key
JWT_EXPIRES_IN=7d

CLIENT_URL=http://localhost:5173

SEED_ADMIN_EMAIL=your_admin_email
SEED_ADMIN_PASSWORD=your_admin_password

SEED_FARMER_EMAIL=your_farmer_email
SEED_FARMER_PASSWORD=your_farmer_password
```

**Important:** Never upload your `.env` file or database credentials to GitHub.

### Step 4: Install Frontend Dependencies

Open another terminal:

```bash
cd client
npm install
```

## 7. Instructions to Run the Application

### Start the Backend

Open a terminal in VS Code:

```bash
cd server
npm run dev
```

The backend runs at:

```text
http://localhost:5000
```

### Start the Frontend

Open another terminal:

```bash
cd client
npm run dev
```

Vite displays the frontend URL in the terminal. Open that URL in your browser.

Usually:

```text
http://localhost:5173
```

If port 5173 is already occupied, Vite may use port 5174.

### Application Access

1. Open the frontend URL.
2. Register a new farmer account or log in.
3. Explore crop information and government schemes.
4. Submit an assistance request.
5. Register and track complaints.
6. Log in as an administrator to manage application information.

**Note:** Demo accounts are available only if the database seed script has been executed. Configure your own credentials rather than publishing private passwords.

## 8. Screenshots and Demonstration

Add actual screenshots of your running application in the `screenshots` folder.

Suggested screenshots:

1. Home Page
2. Farmer Registration Page
3. Farmer Login Page
4. Farmer Dashboard
5. Crop Information Page
6. Government Schemes Page
7. Submit Assistance Request Page
8. Complaints Page
9. Admin Dashboard

Example Markdown:

```markdown
### Home Page
![Home Page](screenshots/home.png)

### Farmer Dashboard
![Farmer Dashboard](screenshots/farmer-dashboard.png)

### Crop Information
![Crop Information](screenshots/crops.png)

### Assistance Request
![Assistance Request](screenshots/assistance-request.png)

### Admin Dashboard
![Admin Dashboard](screenshots/admin-dashboard.png)
```

**Project Demonstration Video:** Add your demonstration video link here after recording it.

## 9. AI Development Experience

AI development tools were used as development assistance during the project.

The development process included using an AI coding assistant to help understand project structure, generate and review code, identify errors, and troubleshoot frontend and backend integration issues.

Examples of AI-assisted development activities included:

- Understanding MERN stack project architecture.
- Identifying and fixing incorrect component import paths.
- Troubleshooting backend and MongoDB connection issues.
- Understanding React components and API integration.
- Debugging application errors during testing.

### Code0 Development Activities

The assessment requires 3–5 specific activities completed using the Code0 VS Code extension.

**Document the actual Code0 activities below after performing them. Do not mark suggested tasks as completed without using Code0.**

| No. | Code0 Activity | What was done |
|---|---|---|
| 1 | Frontend development | Document an actual React component or page developed with Code0. |
| 2 | Backend API development | Document an actual Express API task completed with Code0. |
| 3 | Bug fixing | Document an actual bug identified or fixed using Code0. |
| 4 | Database integration | Document an actual MongoDB/Mongoose task completed using Code0. |
| 5 | Testing and code review | Document an actual testing or code review task completed using Code0. |

Replace these descriptions with the real activities and outcomes from your development experience.

## 10. Future Enhancements

- Weather information integration.
- Real-time agricultural market prices.
- Multilingual voice assistance.
- AI-based crop disease identification.
- SMS and notification support.
- More agricultural services for farmers.

## 11. Conclusion

Krushi Sahayak aims to provide a simple and accessible digital platform for Karnataka farmers. By bringing crop information, government schemes, farming assistance, and complaint management together, the application helps farmers access useful agricultural support through a single platform.

---

**Project Name:** Krushi Sahayak – Smart Farmer Support Portal

**Project Type:** Full Stack Web Application

**Technology Stack:** MERN Stack

**Language Support:** English and Kannada

**Developed as:** Academic / Internship Project

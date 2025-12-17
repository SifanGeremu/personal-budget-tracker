Personal Budget Tracker 📊
A comprehensive full-stack application for managing personal finances with intuitive tracking, analytics, and budget planning features.

🚀 Features
Core Functionalities
📈 Expense Tracking: Log and categorize daily expenses

💰 Income Management: Record multiple income sources

🎯 Budget Planning: Set monthly budgets with visual indicators

📊 Analytics Dashboard: Interactive charts and spending insights

🔔 Smart Notifications: Alerts for overspending and bill reminders

Technical Features
🔐 Secure Authentication: JWT-based user authentication

📱 Responsive Design: Works on desktop, tablet, and mobile

🌙 Dark/Light Mode: Toggle between themes

⚡ Real-time Updates: Instant balance and expense updates

📤 Data Export: Download reports as CSV or PDF

🏗️ Architecture
text
personal-budget-tracker/
├── 📁 personal-budget-tracker-saas-back/    # Backend API
│   ├── src/
│   │   ├── controllers/     # Request handlers
│   │   ├── models/          # Database schemas
│   │   ├── routes/          # API endpoints
│   │   ├── middleware/      # Auth & validation
│   │   └── utils/           # Helper functions
│   ├── package.json
│   └── server.js
│
├── 📁 personal-budget-tracker-saas-front/   # Frontend Application
│   ├── src/
│   │   ├── components/      # React components
│   │   ├── pages/           # Application views
│   │   ├── services/        # API calls
│   │   ├── styles/          # CSS modules
│   │   └── assets/          # Images & icons
│   ├── package.json
│   └── App.js
│
├── 📄 docker-compose.yml    # Container orchestration
├── 📄 README.md             # This file
└── 📄 .gitignore
🛠️ Tech Stack
Backend
Node.js with Express.js framework

MongoDB with Mongoose ODM

JWT for authentication

bcrypt for password hashing

CORS for cross-origin requests

Frontend
React.js with functional components

React Router for navigation

Axios for HTTP requests

Chart.js for data visualization

CSS Modules for styling

Context API for state management

DevOps
Docker for containerization

GitHub Actions for CI/CD

ESLint & Prettier for code quality

📸 Screenshots
Dashboard Overview
https://screenshots/dashboard.png
Main dashboard showing monthly overview, recent transactions, and budget progress

Expense Tracking
https://screenshots/expenses.png
Add and categorize expenses with date, amount, and description

Budget Planning
https://screenshots/budgets.png
Set monthly budgets for different categories with visual progress bars

Analytics
https://screenshots/analytics.png
Interactive charts showing spending patterns and trends

Mobile View
https://screenshots/mobile.png
Responsive design optimized for mobile devices

🚦 Getting Started
Prerequisites
Node.js (v16 or higher)

MongoDB (v4.4 or higher)

npm or yarn package manager

Installation
Clone the repository

bash
git clone https://github.com/SifanGeremu/personal-budget-tracker.git
cd personal-budget-tracker
Set up the backend

bash
cd personal-budget-tracker-saas-back
npm install
cp .env.example .env
# Edit .env with your configurations
npm start
Set up the frontend

bash
cd personal-budget-tracker-saas-front
npm install
npm start
Environment Variables
Backend (.env)

env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/budget-tracker
JWT_SECRET=your_jwt_secret_key_here
NODE_ENV=development
Frontend (.env)

env
REACT_APP_API_URL=http://localhost:5000/api
REACT_APP_ENV=development
🐳 Docker Setup
Run the entire application with Docker Compose:

bash
docker-compose up --build
Access the application at:

Frontend: http://localhost:3000

Backend API: http://localhost:5000

MongoDB: mongodb://localhost:27017

📖 API Documentation
Authentication
text
POST   /api/auth/register    # Register new user
POST   /api/auth/login       # Login user
GET    /api/auth/me          # Get current user
Transactions
text
GET    /api/transactions     # Get all transactions
POST   /api/transactions     # Create new transaction
GET    /api/transactions/:id # Get single transaction
PUT    /api/transactions/:id # Update transaction
DELETE /api/transactions/:id # Delete transaction
Budgets
text
GET    /api/budgets          # Get all budgets
POST   /api/budgets          # Create new budget
PUT    /api/budgets/:id      # Update budget
Categories
text
GET    /api/categories       # Get all categories
POST   /api/categories       # Create new category
🧪 Testing
bash
# Backend tests
cd personal-budget-tracker-saas-back
npm test

# Frontend tests
cd personal-budget-tracker-saas-front
npm test
📈 Deployment
Heroku Deployment
bash
# Deploy backend
heroku create personal-budget-tracker-api
heroku addons:create mongolab
git push heroku main

# Deploy frontend (using buildpack)
heroku create personal-budget-tracker
heroku buildpacks:add mars/create-react-app
git push heroku main
Vercel Deployment (Frontend)
bash
npm run build
vercel --prod
🤝 Contributing
Fork the repository

Create a feature branch (git checkout -b feature/AmazingFeature)

Commit your changes (git commit -m 'Add some AmazingFeature')

Push to the branch (git push origin feature/AmazingFeature)

Open a Pull Request

📄 License
This project is licensed under the MIT License - see the LICENSE file for details.

🆘 Support
For support, email sifan.geremu@example.com or create an issue in the repository.

Made with ❤️ by Sifan Geremu

https://img.shields.io/github/stars/SifanGeremu/personal-budget-tracker?style=social
https://img.shields.io/github/forks/SifanGeremu/personal-budget-tracker?style=social

🔗 Quick Links
Live Demo (Add your deployment link here)

API Documentation

Issue Tracker

Changelog

📊 Project Status
https://img.shields.io/github/workflow/status/SifanGeremu/personal-budget-tracker/CI
https://img.shields.io/github/package-json/v/SifanGeremu/personal-budget-tracker
https://img.shields.io/github/last-commit/SifanGeremu/personal-budget-tracker

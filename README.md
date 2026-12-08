# MESI Library Management System

[![Docker Publish](https://github.com/<owner>/<repo>/actions/workflows/docker-publish.yml/badge.svg)](https://github.com/<owner>/<repo>/actions/workflows/docker-publish.yml)

A professional library management system with role-based access (Admin, Staff, Member). Built with React, Material-UI, Node.js, Express, and MongoDB.

## 🎯 Features

### Admin Features
- Dashboard with system statistics
- User management (CRUD)
- View all reports (Loans, Fines, Members)
- Fine management and waiver
- System overview

### Staff Features
- Dashboard with quick stats
- Book checkout/return operations
- Member search and management
- Loan processing
- Inventory management

### Member Features
- Personal dashboard
- View active loans and renewals
- Browse book catalog
- Pay outstanding fines
- View personal profile

## 📋 Prerequisites

- Node.js (v14 or higher)
- npm or yarn
- MongoDB (local or cloud)

## 🚀 Installation

### 1. Clone the repository
```bash
cd MESI
```

### 2. Install Server Dependencies
```bash
cd server
npm install
```

### 3. Install Client Dependencies
```bash
cd ../client
npm install
```

### 4. Configure Environment Variables

**Server (.env):**
```bash
cp .env.example .env
```

Edit `.env` and update:
```
PORT=5000
MONGO_URI=mongodb://localhost:27017/library
JWT_SECRET=your_secret_key_here
NODE_ENV=development
CORS_ORIGIN=http://localhost:3000
```

**Client (.env):**
```bash
cp .env.example .env
```

Edit `.env`:
```
REACT_APP_API_URL=http://localhost:5000/api
REACT_APP_ENV=development
```

## ▶️ Running the Application

### Start MongoDB (if local)
```bash
mongod
```

### Start the Server
```bash
cd server
npm run dev
```
Server runs on: `http://localhost:5000`

### Start the Client
```bash
cd client
npm start
```
Client runs on: `http://localhost:3000`

## 🔐 Default Credentials

### Admin
- Username: `admin`
- Email: `admin@library.com`
- Password: `admin123`

### Staff
- Username: `staff`
- Email: `staff@library.com`
- Password: `staff123`

### Member
- Username: `meseret`
- Email: `meseret@gmail.com`
- Password: `5269`

## 📁 Project Structure

```
MESI/
├── client/
│   ├── src/
│   │   ├── components/
│   │   │   ├── admin/          # Admin components
│   │   │   ├── staff/          # Staff components
│   │   │   ├── member/         # Member components
│   │   │   └── common/         # Shared components
│   │   ├── pages/              # Page components
│   │   ├── services/           # API services
│   │   ├── context/            # Context providers
│   │   ├── hooks/              # Custom hooks
│   │   ├── utils/              # Utilities
│   │   ├── styles/             # CSS/Theme
│   │   └── App.js              # Main app
│   └── package.json
│
├── server/
│   ├── controllers/            # Business logic
│   ├── models/                 # Database schemas
│   ├── routes/                 # API routes
│   ├── middleware/             # Express middleware
│   ├── config/                 # Configuration
│   ├── utils/                  # Helper functions
│   ├── index.js                # Entry point
│   └── package.json
```

## 🔌 API Endpoints

### Auth Routes
- `POST /api/auth/login` - User login
- `POST /api/auth/register` - User registration
- `POST /api/auth/forgot-password` - Password reset

### Admin Routes (`/api/admin`)
- `GET /statistics` - System statistics
- `GET /users` - All users
- `PUT /users/:id` - Update user
- `DELETE /users/:id` - Delete user
- `GET /reports/loans` - Loans report
- `GET /reports/fines` - Fines report
- `GET /fines` - All fines
- `PATCH /fines/:id/waive` - Waive fine

### Staff Routes (`/api/staff`)
- `POST /checkout` - Issue loan
- `PATCH /:loanId/return` - Return book
- `GET /members/search` - Search members

### Member Routes (`/api/member`)
- `GET /profile` - User profile
- `PUT /profile` - Update profile
- `GET /loans` - My loans
- `GET /fines` - My fines
- `POST /fines/:id/pay` - Pay fine
- `GET /catalog` - Book catalog
- `GET /books/search` - Search books

## 🛠️ Development

### Run Tests
```bash
cd client
npm test

cd server
npm test
```

### Build for Production
```bash
cd client
npm run build
```

## 📝 Environment Variables

### Server
- `PORT` - Server port (default: 5000)
- `MONGO_URI` - MongoDB connection string
- `JWT_SECRET` - JWT secret key
- `NODE_ENV` - Environment (development/production)
- `CORS_ORIGIN` - Client origin for CORS

### Client
- `REACT_APP_API_URL` - API base URL
- `REACT_APP_ENV` - Environment

## 🤝 Contributing

1. Create a feature branch
2. Commit changes
3. Push to branch
4. Create Pull Request

## 📄 License

This project is licensed under the MIT License.

## 📞 Support

For issues or questions, please contact the development team.

## 🚢 Deployment

This repository includes a GitHub Actions workflow that builds the multi-stage `Dockerfile` and publishes images to GitHub Container Registry (GHCR).

- Trigger: push to `main`, tags `v*`, or manual `workflow_dispatch`.
- Image name: `ghcr.io/<owner>/mesi` (the workflow tags `latest` and the commit SHA).

Pull & run the published image (GHCR example):
```bash
docker pull ghcr.io/<owner>/mesi:latest
docker run -d \
	-e MONGO_URI='mongodb://mongo:27017/library' \
	-e JWT_SECRET='your_jwt_secret' \
	-e NODE_ENV=production \
	-p 5000:5000 \
	ghcr.io/<owner>/mesi:latest
```

Docker Hub example (this repo pushes to `meseret/mesi` when DOCKERHUB secrets are provided):
```bash
docker pull meseret/mesi:latest
docker run -d \
	-e MONGO_URI='mongodb://mongo:27017/library' \
	-e JWT_SECRET='your_jwt_secret' \
	-e NODE_ENV=production \
	-p 5000:5000 \
	meseret/mesi:latest
```

Docker Hub option
- If you prefer Docker Hub, add `DOCKERHUB_USERNAME` and `DOCKERHUB_TOKEN` as repository secrets and I can update the workflow to push to Docker Hub instead.
If you prefer Docker Hub, add these repository secrets in your GitHub repo settings:

- `DOCKERHUB_USERNAME` — your Docker Hub username (example: `meseret`)
- `DOCKERHUB_TOKEN` — a Docker Hub access token (create one at https://hub.docker.com/settings/security)

The included workflow will push to `docker.io/meseret/mesi` when those secrets are present.

CI status badge: after you push the workflow to `main`, replace `<owner>` and `<repo>` in the badge URL above with your GitHub owner and repo name to show the live status.

If you want, I can also:
- Update the workflow to publish to Docker Hub
- Add a short `README_DEPLOY.md` with `docker-compose` examples and TLS instructions
- Create a GitHub Actions secret guide for your repo

Tell me which of these you'd like next.

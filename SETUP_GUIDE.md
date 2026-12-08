# Setup Guide

## Initial Setup

### 1. Database Setup

Make sure MongoDB is running. The default connection string is:
```
mongodb://localhost:27017/library
```

If using MongoDB Atlas (cloud), update your `.env`:
```
MONGO_URI=mongodb+srv://username:password@cluster.mongodb.net/library
```

### 2. Server Setup

```bash
cd server
npm install
cp .env.example .env
# Update .env with your configuration
npm run dev
```

The server will:
- Connect to MongoDB
- Create default users (admin, staff, member)
- Start on port 5000

### 3. Client Setup

```bash
cd ../client
npm install
cp .env.example .env
npm start
```

The client will start on port 3000.

## Default Users

After first run, these users are automatically created:

| Role | Username | Email | Password |
|------|----------|-------|----------|
| Admin | admin | admin@library.com | admin123 |
| Staff | staff | staff@library.com | staff123 |
| Member | meseret | meseret@gmail.com | 5269 |

## Folder Structure Details

### Client (`/client/src/`)

**Components:**
- `/admin` - Admin dashboard, user management, reports
- `/staff` - Staff dashboard, checkout/return workflows
- `/member` - Member dashboard, loans, fines, catalog
- `/common` - Reusable components (Sidebar, Modal, etc.)

**Services:**
- `authService.js` - Authentication API calls
- `adminService.js` - Admin operations
- `staffService.js` - Staff operations
- `memberService.js` - Member operations

**Context:**
- `AuthContext.jsx` - Authentication state management

**Utils:**
- `auth.js` - Token management
- `user.js` - User data
- `constants.js` - Role and status constants
- `helpers.js` - Utility functions

**Styles:**
- `global.css` - Global styles
- `theme.js` - Theme configuration

**Hooks:**
- `useCustomAuth.js` - Custom auth hook
- `useLocalStorage.js` - Local storage hook

### Server (`/server/`)

**Controllers:**
- `authController.js` - Authentication logic
- `bookController.js` - Book operations
- `memberController.js` - Member operations
- `loanController.js` - Loan operations
- `adminController.js` - Admin operations
- `staffController.js` - Staff operations
- `fineController.js` - Fine management

**Models:**
- `User.js` - User schema
- `Book.js` - Book schema
- `Member.js` - Member schema
- `Loan.js` - Loan schema
- `Fine.js` - Fine schema

**Routes:**
- `auth.js` - Authentication routes
- `books.js` - Book routes
- `members.js` - Member routes
- `loans.js` - Loan routes
- `admin.js` - Admin routes
- `staff.js` - Staff routes
- `member.js` - Member routes

**Middleware:**
- `authMiddleware.js` - JWT verification
- `roleMiddleware.js` - Role-based access control
- `errorMiddleware.js` - Error handling
- `validateMiddleware.js` - Input validation

**Utils:**
- `helpers.js` - Helper functions

**Config:**
- `env.js` - Environment configuration
- `db.js` - Database connection

## Common Tasks

### Adding a New Feature

1. Create API endpoint in server
2. Create service function in client
3. Create component in client
4. Add route in App.js
5. Add menu item if needed

### Creating a New Role

1. Update `ROLES` in `/client/src/utils/constants.js`
2. Update role enum in User model
3. Create role-specific components in `/client/src/components/`
4. Create role-specific service in `/client/src/services/`
5. Update Sidebar navigation logic
6. Add role-based routes in App.js

### Database Troubleshooting

**Connection Issues:**
- Check MongoDB is running: `mongod`
- Verify connection string in `.env`
- Check firewall rules

**Reset Database:**
```bash
# Stop server
# Delete database in MongoDB
# Restart server - will recreate default users
```

## Performance Tips

1. Use pagination for large datasets
2. Implement search with debouncing
3. Cache frequently accessed data
4. Use React.memo for expensive components
5. Optimize image loading

## Security Checklist

- [ ] Update JWT_SECRET in production
- [ ] Enable HTTPS in production
- [ ] Set NODE_ENV=production
- [ ] Update CORS_ORIGIN for production domain
- [ ] Use environment variables for sensitive data
- [ ] Implement rate limiting
- [ ] Add input sanitization
- [ ] Enable HTTPS for MongoDB connection

## Deployment

### Server (Heroku)
```bash
cd server
heroku create your-app-name
git push heroku main
```

### Client (Netlify/Vercel)
```bash
cd client
npm run build
# Deploy build folder to Netlify/Vercel
```

## Troubleshooting

**Port already in use:**
```bash
# Find process using port 5000
lsof -i :5000
# Kill process
kill -9 <PID>
```

**MongoDB connection error:**
- Ensure MongoDB is running
- Check connection string
- Verify credentials if using MongoDB Atlas

**CORS errors:**
- Update CORS_ORIGIN in server .env
- Ensure client and server are communicating properly

const express = require('express');
const fs = require('fs');
const path = require('path');
const cors = require('cors');
const morgan = require('morgan');
const dotenv = require('dotenv');
const connectDB = require('./config/db');
const config = require('./config');

const authRoutes = require('./routes/auth');
const booksRoutes = require('./routes/books');
const membersRoutes = require('./routes/members');
const loansRoutes = require('./routes/loans');
const adminRoutes = require('./routes/admin');
const staffRoutes = require('./routes/staff');
const memberRoutes = require('./routes/member');
const authMiddleware = require('./middleware/authMiddleware');
const User = require('./models/User');

dotenv.config();

const app = express();

const createDefaultUsers = async () => {
  const defaultUsers = [
    {
      username: 'admin',
      email: 'admin@library.com',
      password: 'admin123',
      role: 'admin',
    },
    {
      username: 'staff',
      email: 'staff@library.com',
      password: 'staff123',
      role: 'staff',
    },
    {
      username: 'meseret',
      email: 'meseret@gmail.com',
      password: '5269',
      role: 'member',
    },
  ];

  for (const defaultUser of defaultUsers) {
    const existingUser = await User.findOne({
      $or: [{ email: defaultUser.email }, { username: defaultUser.username }],
    });

    if (existingUser) {
      existingUser.username = defaultUser.username;
      existingUser.email = defaultUser.email;
      existingUser.role = defaultUser.role;
      existingUser.isActive = true;
      await existingUser.setPassword(defaultUser.password);
      await existingUser.save();
      console.log(`Updated default user: ${defaultUser.email} (${defaultUser.role})`);
      continue;
    }

    const user = new User({
      username: defaultUser.username,
      email: defaultUser.email,
      role: defaultUser.role,
      isActive: true,
    });
    await user.setPassword(defaultUser.password);
    await user.save();
    console.log(`Created default user: ${defaultUser.email} (${defaultUser.role})`);
  }
};

app.use(cors({
  origin: config.corsOrigin,
  credentials: true,
}));
app.use(express.json());
app.use(morgan('dev'));

app.use('/api/auth', authRoutes);
app.use('/api/books', authMiddleware, booksRoutes);
app.use('/api/members', authMiddleware, membersRoutes);
app.use('/api/loans', authMiddleware, loansRoutes);

// Role-specific routes
app.use('/api/admin', authMiddleware, adminRoutes);
app.use('/api/staff', authMiddleware, staffRoutes);
app.use('/api/member', authMiddleware, memberRoutes);

// Serve client build in production
if (process.env.NODE_ENV === 'production') {
  const clientBuildCandidates = [
    path.join(__dirname, 'client', 'build'),
    path.join(__dirname, '..', 'client', 'build'),
  ];
  const clientBuildPath = clientBuildCandidates.find((candidate) => fs.existsSync(candidate));

  if (clientBuildPath) {
    app.use(express.static(clientBuildPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(clientBuildPath, 'index.html'));
    });
  } else {
    app.get('*', (req, res) => {
      res.status(404).json({
        message: 'Frontend build not found. Build the client before deployment.',
      });
    });
  }
} else {
  app.get('/', (req, res) => {
    res.send('Library management API is running');
  });
}

connectDB().then(async () => {
  await createDefaultUsers();
  app.listen(config.port, () => {
    console.log(`Server is running on port ${config.port}`);
  });
});

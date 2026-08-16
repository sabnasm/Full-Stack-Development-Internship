const express = require('express');
const cors = require('cors');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const prisma = require('./db');

const app = express();
app.use(express.json());
app.use(cors());

const SECRET_KEY = 'your_super_secret_jwt_key';

// Signup Route
app.post('/signup', async (req, res) => {
  try {
    const { name, email, password } = req.body;
    const existingUser = await prisma.user.findUnique({ where: { email } });
    if (existingUser) {
      return res.status(400).json({ error: 'User already exists' });
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    const newUser = await prisma.user.create({
      data: { name, email, password: hashedPassword }
    });

    res.status(201).json({ message: 'User registered successfully!', userId: newUser.id });
  } catch (err) {
    res.status(500).json({ error: 'Server error during signup', details: err.message });
  }
});

// Login Route
app.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await prisma.user.findUnique({ where: { email } });
    if (!user) {
      return res.status(400).json({ error: 'Invalid email or password' });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(400).json({ error: 'Invalid email or password' });
    }

    const token = jwt.sign({ email: user.email, name: user.name }, SECRET_KEY, { expiresIn: '1h' });
    res.json({ message: 'Login successful', token, name: user.name });
  } catch (err) {
    res.status(500).json({ error: 'Server error during login' });
  }
});

// Protected Route
app.get('/users', async (req, res) => {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];

  if (!token) {
    return res.status(401).json({ error: 'Access denied. No token provided.' });
  }

  jwt.verify(token, SECRET_KEY, async (err, decoded) => {
    if (err) {
      return res.status(403).json({ error: 'Invalid or expired token' });
    }

    try {
      const users = await prisma.user.findMany({
        select: { id: true, name: true, email: true, createdAt: true }
      });
      res.json(users);
    } catch (dbErr) {
      res.status(500).json({ error: 'Failed to fetch users from database' });
    }
  });
});
app.get('/', (req, res) => {
  res.json({ message: "API is running successfully!" });
});
app.listen(3000, () => {
  console.log('Full-stack server running on http://localhost:3000');
});
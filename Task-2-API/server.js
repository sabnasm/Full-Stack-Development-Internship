const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const db = require('./db');
const express = require('express');
const app = express();
const cors = require('cors');
app.use(cors());
const PORT = 3000;

app.use(express.json());

app.get('/', (req, res) => {
    res.send('API is running!');
});
// POST: Create a new user
app.post('/users', (req, res) => {
    const { name, email } = req.body;
    const sql = 'INSERT INTO users (name, email) VALUES (?, ?)';
    
    db.query(sql, [name, email], (err, result) => {
        if (err) return res.status(500).send(err);
        res.status(201).send({ id: result.insertId, name, email });
    });
});
// GET: Read all users
app.get('/users', (req, res) => {
    db.query('SELECT * FROM users', (err, results) => {
        if (err) return res.status(500).send(err);
        res.json(results);
    });
});
app.put('/users/:id', (req, res) => {
    const { name, email } = req.body;
    const { id } = req.params;
    const sql = 'UPDATE users SET name = ?, email = ? WHERE id = ?';
    
    db.query(sql, [name, email, id], (err, result) => {
        if (err) return res.status(500).send(err);
        res.status(200).send({ message: 'User updated successfully' });
    });
});
app.delete('/users/:id', (req, res) => {
    const { id } = req.params;
    const sql = 'DELETE FROM users WHERE id = ?';
    
    db.query(sql, [id], (err, result) => {
        if (err) return res.status(500).send(err);
        res.status(200).send({ message: 'User deleted successfully' });
    });
});
// SIGNUP Route (Hash password before saving)
app.post('/signup', async (req, res) => {
  try {
    const { name, email, password } = req.body;
    const hashedPassword = await bcrypt.hash(password, 10);

    const query = 'INSERT INTO users (name, email, password) VALUES (?, ?, ?)';
    db.query(query, [name, email, hashedPassword], (err, result) => {
      if (err) return res.status(400).json({ error: 'Email already exists or invalid data' });
      res.status(201).json({ message: 'User registered successfully!' });
    });
  } catch (err) {
    res.status(500).json({ error: 'Server error during signup' });
  }
});

// LOGIN Route (Verify password and generate JWT)
app.post('/login', (req, res) => {
  const { email, password } = req.body;

  const query = 'SELECT * FROM users WHERE email = ?';
  db.query(query, [email], async (err, results) => {
    if (err) return res.status(500).json({ error: 'Server error' });
    if (results.length === 0) return res.status(401).json({ error: 'User not found' });

    const user = results[0];
    const match = await bcrypt.compare(password, user.password);

    if (!match) return res.status(401).json({ error: 'Incorrect password' });

    // Generate JWT token
    const token = jwt.sign({ id: user.id, email: user.email }, 'your_jwt_secret_key', { expiresIn: '1h' });

    res.json({ message: 'Login successful', token, name: user.name });
  });
});

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});



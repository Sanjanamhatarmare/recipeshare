const express = require('express');
 const router = express.Router();
 const bcrypt = require('bcrypt');
 const jwt = require('jsonwebtoken');
 const User = require('../models/User');
 const { JWT_SECRET } = require('../config');
 // Register
 router.post('/register', async (req, res) => {
 try {
 const { name, email, password } = req.body;
 if (!name || !email || !password) return res.status(400).json({ message:
 'Missing fields' });
 const existing = await User.findOne({ email });
 if (existing) return res.status(400).json({ message: 'Email already used' });
 const hash = await bcrypt.hash(password, 10);
 const user = await User.create({ name, email, passwordHash: hash });
 const token = jwt.sign({ id: user._id }, JWT_SECRET, { expiresIn: '7d' });
 res.json({ token, user: { id: user._id, name: user.name, email:
 user.email } });

 } catch (err) { res.status(500).json({ message: err.message }); }
 });
 // Login
 router.post('/login', async (req, res) => {
 try {
 const { email, password } = req.body;
 if (!email || !password) return res.status(400).json({ message: 'Missing fields' });
 const user = await User.findOne({ email });
 if (!user) return res.status(400).json({ message: 'Invalid credentials' });
 const ok = await user.comparePassword(password);
 if (!ok) return res.status(400).json({ message: 'Invalid credentials' });
 const token = jwt.sign({ id: user._id }, JWT_SECRET, { expiresIn: '7d' });
 res.json({ token, user: { id: user._id, name: user.name, email:
 user.email } });
 } catch (err) { res.status(500).json({ message: err.message }); }
 });
 module.exports = router;
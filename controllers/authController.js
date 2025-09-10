const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const userModel = require('../models/userModel');
const config = require('../config/config');

const register = async (req, res) => {
  const { username, email, password, role } = req.body;
  if (!username || !email || !password) {
    return res.status(400).json({ message: 'All fields are required.' });
  }
  // Check for unique username/email
  const existingUser = await userModel.getUserByUsername(username) || await userModel.getUserByEmail(email);
  if (existingUser) {
    return res.status(409).json({ message: 'Username or email already exists.' });
  }
  const hashedPassword = await bcrypt.hash(password, 10);
  const userId = await userModel.createUser(username, email, hashedPassword, role);
  res.status(201).json({ message: 'User registered successfully.', userId });
};

const login = async (req, res) => {
  const { username, password } = req.body;
  if (!username || !password) {
    return res.status(400).json({ message: 'Username and password required.' });
  }
  const user = await userModel.getUserByUsername(username);
  if (!user) {
    return res.status(401).json({ message: 'Invalid credentials.' });
  }
  const match = await bcrypt.compare(password, user.password);
  if (!match) {
    return res.status(401).json({ message: 'Invalid credentials.' });
  }
  const token = jwt.sign({ id: user.id, role: user.role }, config.jwtSecret, { expiresIn: '1h' });
  res.json({ token });
};

module.exports = { register, login };

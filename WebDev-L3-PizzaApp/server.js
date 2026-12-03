const express = require('express');
const cors = require('cors');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');
const cron = require('node-cron');
const path = require('path');
const app = express();
app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

const JWT_SECRET = "oibsib-pizza-secret-2026";
const LOW_STOCK = 20;

// MongoDB Try - Agar nahi hai to Memory Mode
try {
  const mongoose = require('mongoose');
  mongoose.connect('mongodb://127.0.0.1:27017/pizzaApp')
    .then(() => console.log("✅ MongoDB Connected"))
    .catch(() => console.log("⚠️ Memory Mode - MongoDB Not Found"));
} catch(e) { console.log("Memory Mode"); }

let users = [{ id: 1, name: "Admin", email: "admin@pizza.com", password: bcrypt.hashSync("Admin123", 10), role: "admin", verified: true }];
let inventory = {
  bases: [
    { id: 'thin', name: 'Thin Crust', stock: 45, price: 99 },
    { id: 'thick', name: 'Thick Crust', stock: 30, price: 119 },
    { id: 'cheese-burst', name: 'Cheese Burst', stock: 25, price: 149 },
    { id: 'whole-wheat', name: 'Whole Wheat', stock: 18, price: 129 },
    { id: 'gluten-free', name: 'Gluten Free', stock: 35, price: 159 },
  ],
  sauces: [
    { id: 'tomato', name: 'Tomato Basil', stock: 50, price: 0 },
    { id: 'bbq', name: 'BBQ Sauce', stock: 40, price: 20 },
    { id: 'alfredo', name: 'Alfredo White', stock: 28, price: 30 },
    { id: 'pesto', name: 'Pesto', stock: 22, price: 30 },
    { id: 'peri', name: 'Peri Peri', stock: 33, price: 20 },
  ],
  cheeses: [
    { id: 'mozzarella', name: 'Mozzarella', stock: 60, price: 0 },
    { id: 'cheddar', name: 'Cheddar', stock: 35, price: 40 },
    { id: 'parmesan', name: 'Parmesan', stock: 26, price: 50 },
    { id: 'vegan', name: 'Vegan Cheese', stock: 15, price: 60 },
  ],
  vegetables: [
    { id: 'onion', name: 'Onion', stock: 80, price: 20 },
    { id: 'capsicum', name: 'Capsicum', stock: 70, price: 20 },
    { id: 'tomato-veg', name: 'Tomato', stock: 65, price: 20 },
    { id: 'mushroom', name: 'Mushroom', stock: 40, price: 30 },
    { id: 'corn', name: 'Sweet Corn', stock: 55, price: 20 },
    { id: 'paneer', name: 'Paneer', stock: 30, price: 40 },
    { id: 'jalapeno', name: 'Jalapeno', stock: 25, price: 30 },
  ]
};
let orders = [];
let orderId = 1001;
const pizzas = [
  { id: 1, name: "Margherita", desc: "Classic cheese & tomato", price: 199, img: "🍕" },
  { id: 2, name: "Veggie Supreme", desc: "Onion, Capsicum, Corn", price: 299, img: "🥦" },
  { id: 3, name: "Paneer Tikka", desc: "Spicy paneer + onion", price: 349, img: "🧀" },
  { id: 4, name: "BBQ Blast", desc: "BBQ sauce + corn", price: 329, img: "🔥" },
  { id: 5, name: "Cheese Burst Special", desc: "Double cheese", price: 399, img: "🧀" },
  { id: 6, name: "Peri Peri Paneer", desc: "Fiery peri peri", price: 379, img: "🌶️" },
];

function auth(req, res, next) {
  const token = req.headers.authorization?.split(' ')[1];
  if (!token) return res.status(401).json({ error: "No token" });
  try { req.user = jwt.verify(token, JWT_SECRET); next(); } catch { return res.status(401).json({ error: "Invalid token" }); }
}
function adminOnly(req, res, next) { if (req.user.role !== 'admin') return res.status(403).json({ error: "Admin only" }); next(); }
function checkLowStock() {
  let low = [];
  ['bases','sauces','cheeses','vegetables'].forEach(cat => inventory[cat].forEach(i => { if (i.stock < LOW_STOCK) low.push(`${i.name} (${i.stock})`); }));
  if (low.length) console.log("🚨 LOW STOCK ALERT:", low.join(", "));
  return low;
}

// AUTH
app.post('/api/register', async (req, res) => {
  const { name, email, password } = req.body;
  if (users.find(u => u.email === email)) return res.status(400).json({ error: "Email exists" });
  const user = { id: Date.now(), name, email, password: await bcrypt.hash(password, 10), role: 'user', verified: false, verifyToken: "verify_" + Date.now() };
  users.push(user);
  console.log(`📧 Verify Link: http://localhost:3000/api/verify/${user.verifyToken}`);
  res.json({ message: "Registered! Verify link in console.", verifyLink: `/api/verify/${user.verifyToken}` });
});
app.get('/api/verify/:token', (req, res) => {
  const u = users.find(x => x.verifyToken === req.params.token);
  if (!u) return res.send("Invalid Link");
  u.verified = true; res.send("<h2>✅ Verified! Now login</h2><a href='/'>Go App</a>");
});
app.post('/api/login', async (req, res) => {
  const { email, password } = req.body;
  const user = users.find(u => u.email === email);
  if (!user) return res.status(400).json({ error: "User not found" });
  if (!user.verified && user.role === 'user') return res.status(400).json({ error: "Verify email first. Check console." });
  if (!await bcrypt.compare(password, user.password)) return res.status(400).json({ error: "Wrong password" });
  const token = jwt.sign({ id: user.id, email: user.email, role: user.role, name: user.name }, JWT_SECRET, { expiresIn: '24h' });
  res.json({ token, user: { name: user.name, email: user.email, role: user.role } });
});
app.post('/api/forgot', (req, res) => {
  const user = users.find(u => u.email === req.body.email);
  if (!user) return res.status(400).json({ error: "Email not found" });
  user.resetToken = "reset_" + Date.now();
  console.log(`📧 Reset Link: http://localhost:3000/api/reset/${user.resetToken}`);
  res.json({ message: "Reset link sent", resetLink: `/api/reset/${user.resetToken}` });
});

// PIZZAS + ORDERS
app.get('/api/pizzas', (req, res) => res.json(pizzas));
app.get('/api/inventory', auth, (req, res) => res.json(inventory));
app.post('/api/orders', auth, (req, res) => {
  const { items, customPizza, total, payment } = req.body;
  if (customPizza) {
    const dec = (cat, id) => { const it = inventory[cat].find(x => x.id === id); if (it) it.stock = Math.max(0, it.stock - 1); };
    dec('bases', customPizza.base); dec('sauces', customPizza.sauce); dec('cheeses', customPizza.cheese);
    customPizza.vegetables.forEach(v => dec('vegetables', v));
  }
  const order = { id: orderId++, userId: req.user.id, userName: req.user.name, userEmail: req.user.email, items, customPizza, total, payment, status: "Order Received", createdAt: new Date().toLocaleString() };
  orders.push(order); checkLowStock();
  res.json({ message: "Order Confirmed!", order });
});
app.get('/api/my-orders', auth, (req, res) => res.json(orders.filter(o => o.userId === req.user.id)));

// ADMIN
app.post('/api/admin/login', async (req, res) => {
  const admin = users.find(u => u.email === req.body.email && u.role === 'admin');
  if (!admin || !await bcrypt.compare(req.body.password, admin.password)) return res.status(400).json({ error: "Invalid admin" });
  const token = jwt.sign({ id: admin.id, email: admin.email, role: 'admin', name: 'Admin' }, JWT_SECRET, { expiresIn: '24h' });
  res.json({ token, user: { name: "Admin", email: admin.email, role: "admin" } });
});
app.get('/api/admin/orders', auth, adminOnly, (req, res) => res.json(orders));
app.put('/api/admin/orders/:id', auth, adminOnly, (req, res) => {
  const o = orders.find(x => x.id == req.params.id); o.status = req.body.status; res.json({ order: o });
});
app.put('/api/admin/inventory/:cat/:id', auth, adminOnly, (req, res) => {
  const item = inventory[req.params.cat]?.find(x => x.id === req.params.id); item.stock = req.body.stock; res.json({ item });
});
app.get('/api/admin/low-stock', auth, adminOnly, (req, res) => res.json({ threshold: LOW_STOCK, lowItems: checkLowStock() }));

cron.schedule('* * * * *', () => { const low = checkLowStock(); if (low.length) console.log("[CRON] Low stock alert sent"); });

app.listen(3000, () => console.log("🍕 Running on http://localhost:3000"));
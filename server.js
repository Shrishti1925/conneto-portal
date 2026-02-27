const express = require('express');
const path = require('path');
require('dotenv').config();

const app = express();

// ─── Middleware ─────────────────────────────────────────
app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

// ─── View Engine ────────────────────────────────────────
app.set('view engine', 'ejs');
app.set('views', __dirname);

// ─── Routes ─────────────────────────────────────────────

// Home Page
app.get('/', (req, res) => {
    res.render('index', { title: 'Conneto — India\'s Premier Internship Portal' });
});

// Contact Page (GET)
app.get('/contact', (req, res) => {
    res.render('contact', { title: 'Contact Us - Conneto' });
});

// Contact Form Submit (POST)
app.post('/contact', (req, res) => {
    const { name, email, message } = req.body;

    console.log("📩 New Contact Message");
    console.log("Name:", name);
    console.log("Email:", email);
    console.log("Message:", message);

    res.render('thankyou', { title: 'Thank You - Conneto', name });
});

// 404 Handler
app.use((req, res) => {
    res.status(404).render('404', { title: '404 - Page Not Found' });
});

// ─── Start Server ───────────────────────────────────────
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`🚀 Conneto server running at http://localhost:${PORT}`);
});

module.exports = app;
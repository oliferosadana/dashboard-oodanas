const express = require('express');
const session = require('express-session');
const flash = require('connect-flash');
const bodyParser = require('body-parser');
const path = require('path');
require('dotenv').config({ path: './config.env' });

const app = express();
const PORT = process.env.PORT || 3000;

// Set view engine
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// Middleware - urutan yang benar
app.use(bodyParser.urlencoded({ extended: true }));
app.use(bodyParser.json());
app.use(express.static(path.join(__dirname, 'public')));

// Session configuration - HARUS sebelum flash
app.use(session({
    secret: process.env.SESSION_SECRET || 'your-secret-key-here',
    resave: false,
    saveUninitialized: false,
    cookie: { secure: false, maxAge: 24 * 60 * 60 * 1000 } // 24 hours
}));

// Flash messages - HARUS setelah session
app.use(flash());

// Global variables for views
app.use((req, res, next) => {
    try {
        res.locals.success_msg = req.flash('success');
        res.locals.error_msg = req.flash('error');
        res.locals.user = req.session && req.session.user ? req.session.user : null;
        next();
    } catch (error) {
        console.error('Error in global middleware:', error);
        res.locals.success_msg = [];
        res.locals.error_msg = [];
        res.locals.user = null;
        next();
    }
});

// Routes
app.use('/', require('./routes/user'));
app.use('/admin', require('./routes/admin'));

// Health check endpoint for monitoring
app.get('/health', (req, res) => {
  res.status(200).json({
    status: 'healthy',
    timestamp: new Date().toISOString(),
    uptime: process.uptime(),
    environment: process.env.NODE_ENV || 'development',
    version: process.env.npm_package_version || '1.0.0'
  });
});

// 404 handler
app.use((req, res) => {
    try {
        res.status(404).render('404', { 
            title: '404 - Halaman Tidak Ditemukan',
            user: req.session && req.session.user ? req.session.user : null
        });
    } catch (error) {
        console.error('Error rendering 404:', error);
        res.status(404).send('404 - Halaman Tidak Ditemukan');
    }
});

// Error handler
app.use((err, req, res, next) => {
    console.error('Error occurred:', err.stack);
    
    try {
        res.status(500).render('error', { 
            title: '500 - Server Error',
            user: req.session && req.session.user ? req.session.user : null,
            error: process.env.NODE_ENV === 'development' ? err : {}
        });
    } catch (renderError) {
        console.error('Error rendering error page:', renderError);
        res.status(500).send('500 - Server Error');
    }
});

// Start server
app.listen(PORT, () => {
    console.log(`Server berjalan di http://localhost:${PORT}`);
    console.log(`Admin panel: http://localhost:${PORT}/admin/login`);
    console.log(`Username: admin, Password: admin123`);
});

const express = require('express');
const router = express.Router();
const bcrypt = require('bcryptjs');
const db = require('../config/database');
const { isAdmin, isAuthenticated } = require('../middleware/auth');

// Login page
router.get('/login', (req, res) => {
    try {
        if (req.session && req.session.user) {
            return res.redirect('/admin/dashboard');
        }
        res.render('admin/login', { title: 'Admin Login' });
    } catch (error) {
        console.error('Error in login page:', error);
        res.render('admin/login', { title: 'Admin Login' });
    }
});

// Login process
router.post('/login', async (req, res) => {
    try {
        const { username, password } = req.body;
        
        const [users] = await db.execute(
            'SELECT * FROM users WHERE username = ?',
            [username]
        );
        
        if (users.length === 0) {
            if (req.flash) {
                req.flash('error', 'Username atau password salah.');
            }
            return res.redirect('/admin/login');
        }
        
        const user = users[0];
        const isValidPassword = await bcrypt.compare(password, user.password);
        
        if (!isValidPassword) {
            if (req.flash) {
                req.flash('error', 'Username atau password salah.');
            }
            return res.redirect('/admin/login');
        }
        
        if (user.role !== 'admin') {
            if (req.flash) {
                req.flash('error', 'Anda tidak memiliki akses admin.');
            }
            return res.redirect('/admin/login');
        }
        
        if (req.session) {
            req.session.user = {
                id: user.id,
                username: user.username,
                role: user.role
            };
        }
        
        if (req.flash) {
            req.flash('success', 'Login berhasil!');
        }
        res.redirect('/admin/dashboard');
        
    } catch (error) {
        console.error('Login error:', error);
        if (req.flash) {
            req.flash('error', 'Terjadi kesalahan saat login.');
        }
        res.redirect('/admin/login');
    }
});

// Logout
router.get('/logout', (req, res) => {
    try {
        if (req.session) {
            req.session.destroy();
        }
        if (req.flash) {
            req.flash('success', 'Logout berhasil!');
        }
        res.redirect('/admin/login');
    } catch (error) {
        console.error('Logout error:', error);
        res.redirect('/admin/login');
    }
});

// Admin dashboard
router.get('/dashboard', isAdmin, async (req, res) => {
    try {
        const [products] = await db.execute(`
            SELECT * FROM products ORDER BY created_at DESC
        `);
        
        res.render('admin/dashboard', { 
            products,
            title: 'Admin Dashboard',
            user: req.session && req.session.user ? req.session.user : null
        });
    } catch (error) {
        console.error('Error fetching products:', error);
        if (req.flash) {
            req.flash('error', 'Terjadi kesalahan saat mengambil data produk.');
        }
        res.render('admin/dashboard', { 
            products: [],
            title: 'Admin Dashboard',
            user: req.session && req.session.user ? req.session.user : null
        });
    }
});

// Add product page
router.get('/add', isAdmin, (req, res) => {
    try {
        res.render('admin/add-product', { 
            title: 'Tambah Produk',
            user: req.session && req.session.user ? req.session.user : null
        });
    } catch (error) {
        console.error('Error in add product page:', error);
        res.redirect('/admin/dashboard');
    }
});

// Add product
router.post('/add', isAdmin, async (req, res) => {
    try {
        const { paket, area_1, area_2, area_3, area_4, stok, harga } = req.body;
        
        // Validasi input
        if (!paket || !area_1 || !stok || !harga) {
            if (req.flash) {
                req.flash('error', 'Paket, Area 1, Stok, dan Harga harus diisi.');
            }
            return res.redirect('/admin/add');
        }
        
        // Insert produk baru
        await db.execute(
            'INSERT INTO products (paket, area_1, area_2, area_3, area_4, stok, harga) VALUES (?, ?, ?, ?, ?, ?, ?)',
            [paket, area_1, area_2 || null, area_3 || null, area_4 || null, parseInt(stok), parseFloat(harga)]
        );
        
        if (req.flash) {
            req.flash('success', 'Produk berhasil ditambahkan!');
        }
        res.redirect('/admin/dashboard');
        
    } catch (error) {
        console.error('Error adding product:', error);
        if (req.flash) {
            req.flash('error', 'Terjadi kesalahan saat menambahkan produk.');
        }
        res.redirect('/admin/add');
    }
});

// Edit product page
router.get('/edit/:id', isAdmin, async (req, res) => {
    try {
        const { id } = req.params;
        const [products] = await db.execute(
            'SELECT * FROM products WHERE id = ?',
            [id]
        );
        
        if (products.length === 0) {
            if (req.flash) {
                req.flash('error', 'Produk tidak ditemukan.');
            }
            return res.redirect('/admin/dashboard');
        }
        
        res.render('admin/edit-product', { 
            product: products[0],
            title: 'Edit Produk',
            user: req.session && req.session.user ? req.session.user : null
        });
        
    } catch (error) {
        console.error('Error fetching product:', error);
        if (req.flash) {
            req.flash('error', 'Terjadi kesalahan saat mengambil data produk.');
        }
        res.redirect('/admin/dashboard');
    }
});

// Edit product process
router.post('/edit/:id', isAdmin, async (req, res) => {
    try {
        const { id } = req.params;
        const { paket, area_1, area_2, area_3, area_4, stok, harga } = req.body;
        
        // Validasi input
        if (!paket || !area_1 || !stok || !harga) {
            if (req.flash) {
                req.flash('error', 'Paket, Area 1, Stok, dan Harga harus diisi.');
            }
            return res.redirect(`/admin/edit/${id}`);
        }
        
        // Update produk
        await db.execute(
            'UPDATE products SET paket = ?, area_1 = ?, area_2 = ?, area_3 = ?, area_4 = ?, stok = ?, harga = ? WHERE id = ?',
            [paket, area_1, area_2 || null, area_3 || null, area_4 || null, parseInt(stok), parseFloat(harga), id]
        );
        
        if (req.flash) {
            req.flash('success', 'Produk berhasil diupdate!');
        }
        res.redirect('/admin/dashboard');
        
    } catch (error) {
        console.error('Error updating product:', error);
        if (req.flash) {
            req.flash('error', 'Terjadi kesalahan saat mengupdate produk.');
        }
        res.redirect(`/admin/edit/${id}`);
    }
});

// Delete product
router.get('/delete/:id', isAdmin, async (req, res) => {
    try {
        const { id } = req.params;
        
        await db.execute('DELETE FROM products WHERE id = ?', [id]);
        
        if (req.flash) {
            req.flash('success', 'Produk berhasil dihapus!');
        }
        res.redirect('/admin/dashboard');
        
    } catch (error) {
        console.error('Error deleting product:', error);
        if (req.flash) {
            req.flash('error', 'Terjadi kesalahan saat menghapus produk.');
        }
        res.redirect('/admin/dashboard');
    }
});

module.exports = router;

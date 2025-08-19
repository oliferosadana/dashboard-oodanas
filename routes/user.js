const express = require('express');
const router = express.Router();
const db = require('../config/database');

// Dashboard user - tampilkan daftar produk
router.get('/', async (req, res) => {
    try {
        const [products] = await db.execute(`
            SELECT id, paket, area_1, area_2, area_3, area_4, stok, harga 
            FROM products 
            ORDER BY created_at DESC
        `);
        
        res.render('user/dashboard', { 
            products,
            title: 'Dashboard Produk',
            user: req.session && req.session.user ? req.session.user : null
        });
    } catch (error) {
        console.error('Error fetching products:', error);
        if (req.flash) {
            req.flash('error', 'Terjadi kesalahan saat mengambil data produk.');
        }
        res.render('user/dashboard', { 
            products: [],
            title: 'Dashboard Produk',
            user: req.session && req.session.user ? req.session.user : null
        });
    }
});

// Search produk berdasarkan area atau paket
router.get('/search', async (req, res) => {
    try {
        const { q } = req.query;
        let products = [];
        
        if (q) {
            const [rows] = await db.execute(`
                SELECT id, paket, area_1, area_2, area_3, area_4, stok, harga 
                FROM products 
                WHERE paket LIKE ? OR area_1 LIKE ? OR area_2 LIKE ? OR area_3 LIKE ? OR area_4 LIKE ?
                ORDER BY created_at DESC
            `, [`%${q}%`, `%${q}%`, `%${q}%`, `%${q}%`, `%${q}%`]);
            products = rows;
        } else {
            const [rows] = await db.execute(`
                SELECT id, paket, area_1, area_2, area_3, area_4, stok, harga 
                FROM products 
                ORDER BY created_at DESC
            `);
            products = rows;
        }
        
        res.render('user/dashboard', { 
            products,
            searchQuery: q,
            title: 'Dashboard Produk',
            user: req.session && req.session.user ? req.session.user : null
        });
    } catch (error) {
        console.error('Error searching products:', error);
        if (req.flash) {
            req.flash('error', 'Terjadi kesalahan saat mencari produk.');
        }
        res.redirect('/');
    }
});

module.exports = router;

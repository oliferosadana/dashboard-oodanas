const isAdmin = (req, res, next) => {
    try {
        if (req.session && req.session.user && req.session.user.role === 'admin') {
            next();
        } else {
            if (req.flash) {
                req.flash('error', 'Akses ditolak. Anda harus login sebagai admin.');
            }
            res.redirect('/admin/login');
        }
    } catch (error) {
        console.error('Error in isAdmin middleware:', error);
        res.redirect('/admin/login');
    }
};

const isAuthenticated = (req, res, next) => {
    try {
        if (req.session && req.session.user) {
            next();
        } else {
            if (req.flash) {
                req.flash('error', 'Silakan login terlebih dahulu.');
            }
            res.redirect('/admin/login');
        }
    } catch (error) {
        console.error('Error in isAuthenticated middleware:', error);
        res.redirect('/admin/login');
    }
};

module.exports = { isAdmin, isAuthenticated };

const db = require('./config/db');

require('dotenv').config();

const express = require('express');
const session = require('express-session');
const authMiddleware = require('./middleware/authMiddleware');
const sessionMiddleware = require('./middleware/sessionMiddleware');
const passport = require('./config/passport');
const authRoutes = require('./routes/authRoutes');
const productRoutes = require('./routes/productRoutes');
const orderRoutes = require('./routes/orderRoutes');
const pdfGenerator = require('./utils/pdfGenerator');
const adminRoutes = require('./routes/adminRoutes');
const path = require('path');

const app = express();

const PORT = process.env.PORT || 3000;

/*
|--------------------------------------------------------------------------
| Middleware
|--------------------------------------------------------------------------
*/

// Formulardaten verarbeiten
app.use(express.urlencoded({ extended: true }));

// JSON-Daten verarbeiten
app.use(express.json());


/*
|--------------------------------------------------------------------------
| Session (30 Minuten)
|--------------------------------------------------------------------------
*/

app.use(
    session({
        secret: process.env.SESSION_SECRET,
        resave: false,
        saveUninitialized: false,
        cookie: {
            maxAge: 30 * 60 * 1000 // 30 Minuten
        }
    })
);

/*
|--------------------------------------------------------------------------
| Passport
|--------------------------------------------------------------------------
*/

app.use(passport.initialize());
app.use(passport.session());

app.use(sessionMiddleware);

// Statische Dateien (CSS, JS, Bilder)
app.use(express.static(path.join(__dirname, 'public')));

app.use('/auth', authRoutes);
app.use('/products', productRoutes);
app.use('/orders', orderRoutes);
app.use(
    '/uploads',
    express.static(
        path.join(__dirname, 'uploads')
    )
);
app.use(
    '/pdf',
    express.static(
        path.join(__dirname, 'pdf')
    )
);
app.use('/admin', adminRoutes);
/*

|--------------------------------------------------------------------------
| Views
|--------------------------------------------------------------------------
*/

app.get('/', (req, res) => {

    if (req.isAuthenticated && req.isAuthenticated()) {
        return res.sendFile(
            path.join(__dirname, 'views', 'minishop.html')
        );
    }

    res.redirect('/login');
});

app.get('/login', (req, res) => {
    res.sendFile(
        path.join(__dirname, 'views', 'login.html')
    );
});

app.get('/register', (req, res) => {
    res.sendFile(
        path.join(__dirname, 'views', 'register.html')
    );
});

app.get(
    '/minishop',
    authMiddleware,
    (req, res) => {
        res.sendFile(
            path.join(__dirname, 'views', 'minishop.html')
        );
    }
);

app.get(
    '/articleDetails',
    authMiddleware,
    (req, res) => {
        res.sendFile(
            path.join(__dirname, 'views', 'articleDetails.html')
        );
    }
);

app.get(
    '/cart',
    authMiddleware,
    (req, res) => {
        res.sendFile(
            path.join(__dirname, 'views', 'cart.html')
        );
    }
);

app.get(
    '/order',
    authMiddleware,
    (req, res) => {
        res.sendFile(
            path.join(__dirname, 'views', 'order.html')
        );
    }
);

app.get('/logout', (req, res, next) => {

    req.logout(function(err) {

        if (err) {
            return next(err);
        }

        req.session.destroy(() => {
            res.redirect('/login');
        });

    });

});

app.get(
    '/admin',
    authMiddleware,
    (req, res) => {

        res.sendFile(
            path.join(
                __dirname,
                'views',
                'adminDashboard.html'
            )
        );

    }
);

/*
|--------------------------------------------------------------------------
| Fehlerseite
|--------------------------------------------------------------------------
*/

app.use((req, res) => {
    res.status(404).send('Seite nicht gefunden');
});

/*
|--------------------------------------------------------------------------
| Server starten
|--------------------------------------------------------------------------
*/

app.listen(PORT, () => {
    console.log(`Server läuft auf http://localhost:${PORT}`);
});
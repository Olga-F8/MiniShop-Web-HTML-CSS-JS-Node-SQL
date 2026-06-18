const bcrypt = require('bcrypt');
const db = require('../config/db');

/*
|--------------------------------------------------------------------------
| Registrierung
|--------------------------------------------------------------------------
*/

async function register(req, res) {

    try {

        const {
            first_name,
            last_name,
            email,
            password,
            confirm_password
        } = req.body;

        // Felder prüfen

        if (
            !first_name ||
            !last_name ||
            !email ||
            !password ||
            !confirm_password
        ) {
            return res.status(400).send(
                'Bitte alle Felder ausfüllen.'
            );
        }

        // Passwörter vergleichen

        if (password !== confirm_password) {
            return res.status(400).send(
                'Passwörter stimmen nicht überein.'
            );
        }

        // Existiert Benutzer bereits?

        const [existingUsers] = await db.query(
            'SELECT * FROM users WHERE email = ?',
            [email]
        );

        if (existingUsers.length > 0) {
            return res.status(400).send(
                'E-Mail existiert bereits.'
            );
        }

        // Passwort verschlüsseln

        const hashedPassword = await bcrypt.hash(
            password,
            10
        );

        // Benutzer speichern

        await db.query(
            `
            INSERT INTO users
            (
                first_name,
                last_name,
                email,
                password
            )
            VALUES (?, ?, ?, ?)
            `,
            [
                first_name,
                last_name,
                email,
                hashedPassword
            ]
        );

        res.redirect('/login');

    } catch (error) {

        console.error(error);

        res.status(500).send(
            'Fehler bei der Registrierung.'
        );
    }
}

/*
|--------------------------------------------------------------------------
| Logout
|--------------------------------------------------------------------------
*/

function logout(req, res, next) {

    req.logout(function (err) {

        if (err) {
            return next(err);
        }

        req.session.destroy(() => {

            res.redirect('/login');

        });

    });
}

module.exports = {
    register,
    logout
};
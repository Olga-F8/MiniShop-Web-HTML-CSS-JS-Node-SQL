const passport = require('passport');
const LocalStrategy = require('passport-local').Strategy;
const bcrypt = require('bcrypt');

const db = require('./db');

passport.use(
    new LocalStrategy(
        {
            usernameField: 'email',
            passwordField: 'password'
        },
        async (email, password, done) => {

            try {

                const [users] = await db.query(
                    'SELECT * FROM users WHERE email = ?',
                    [email]
                );

                if (users.length === 0) {
                    return done(null, false, {
                        message: 'Benutzer nicht gefunden'
                    });
                }

                const user = users[0];

                const passwordMatch = await bcrypt.compare(
                    password,
                    user.password
                );

                if (!passwordMatch) {
                    return done(null, false, {
                        message: 'Falsches Passwort'
                    });
                }

                return done(null, user);

            } catch (error) {

                return done(error);

            }
        }
    )
);

/*
|--------------------------------------------------------------------------
| Session speichern
|--------------------------------------------------------------------------
*/

passport.serializeUser((user, done) => {

    done(null, user.user_id);

});

/*
|--------------------------------------------------------------------------
| Session lesen
|--------------------------------------------------------------------------
*/

passport.deserializeUser(async (id, done) => {

    try {

        const [users] = await db.query(
            'SELECT * FROM users WHERE user_id = ?',
            [id]
        );

        if (users.length === 0) {
            return done(null, false);
        }

        done(null, users[0]);

    } catch (error) {

        done(error);

    }

});

module.exports = passport;
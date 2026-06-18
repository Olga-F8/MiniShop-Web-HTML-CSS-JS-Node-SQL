const express = require('express');
const passport = require('passport');

const router = express.Router();

const authController =
    require('../controllers/authController');

/*
|--------------------------------------------------------------------------
| Registrierung
|--------------------------------------------------------------------------
*/

router.post(
    '/register',
    authController.register
);

/*
|--------------------------------------------------------------------------
| Login
|--------------------------------------------------------------------------
*/

router.post(
    '/login',
    passport.authenticate(
        'local',
        {
            successRedirect: '/minishop',
            failureRedirect: '/login'
        }
    )
);

/*
|--------------------------------------------------------------------------
| Logout
|--------------------------------------------------------------------------
*/

router.get(
    '/logout',
    authController.logout
);

module.exports = router;
function sessionMiddleware(req, res, next) {

    const currentTime = Date.now();

    if (!req.session.lastActivity) {

        req.session.lastActivity = currentTime;

        return next();
    }

    const inactiveTime =
        currentTime - req.session.lastActivity;

    const maxInactiveTime =
        30 * 60 * 1000; // 30 Minuten

    if (inactiveTime > maxInactiveTime) {

        req.logout(function () {

            req.session.destroy(() => {

                return res.redirect('/login');
            });
        });

        return;
    }

    req.session.lastActivity = currentTime;

    next();
}

module.exports = sessionMiddleware;
const express = require('express');
const router = express.Router();

const orderController =
    require('../controllers/orderController');

const authMiddleware =
    require('../middleware/authMiddleware');

/*
|--------------------------------------------------------------------------
| Bestellung speichern
|--------------------------------------------------------------------------
|
| POST /orders
|
*/

router.post(
    '/',
    authMiddleware,
    orderController.createOrder
);

/*
|--------------------------------------------------------------------------
| Bestellung anhand ID laden
|--------------------------------------------------------------------------
|
| GET /orders/:id
|
*/

router.get(
    '/:id',
    authMiddleware,
    orderController.getOrder
);

module.exports = router;
const express = require('express');
const router = express.Router();

const productController =
    require('../controllers/productController');

/*
|--------------------------------------------------------------------------
| Alle Produkte
|--------------------------------------------------------------------------
*/

router.get(
    '/',
    productController.getProducts
);

/*
|--------------------------------------------------------------------------
| Produktsuche
|--------------------------------------------------------------------------
*/

router.get(
    '/search',
    productController.searchProducts
);

/*
|--------------------------------------------------------------------------
| Produkte nach Kategorie
|--------------------------------------------------------------------------
*/

router.get(
    '/category/:category',
    productController.getProductsByCategory
);

/*
|--------------------------------------------------------------------------
| Produktdetails
|--------------------------------------------------------------------------
*/

router.get(
    '/:id',
    productController.getProductById
);

module.exports = router;
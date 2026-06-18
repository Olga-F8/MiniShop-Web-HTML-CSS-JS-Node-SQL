const express = require('express');

const router = express.Router();

const adminController =
    require('../controllers/adminController');

const upload =
    require('../config/multer');

/*
|--------------------------------------------------------------------------
| Kategorien
|--------------------------------------------------------------------------
*/

router.get(
    '/categories',
    adminController.getCategories
);

/*
|--------------------------------------------------------------------------
| Produkte
|--------------------------------------------------------------------------
*/

// Alle Produkte laden
router.get(
    '/products',
    adminController.getProducts
);

// Einzelnes Produkt laden
router.get(
    '/products/:id',
    adminController.getProductById
);

// Produkt anlegen
router.post(
    '/products',
    upload.single('image'),
    adminController.createProduct
);

// Produkt bearbeiten
router.put(
    '/products/:id',
    adminController.updateProduct
);

// Produkt löschen
router.delete(
    '/products/:id',
    adminController.deleteProduct
);

module.exports = router;
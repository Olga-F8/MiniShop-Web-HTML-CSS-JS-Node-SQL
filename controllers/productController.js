const Product = require('../models/Product');

/*
|--------------------------------------------------------------------------
| Alle Produkte
|--------------------------------------------------------------------------
*/

async function getProducts(req, res) {

    try {

        const products =
            await Product.getAllProducts();

        res.json(products);

    } catch (error) {

        console.error(error);

        res.status(500).json({
            message: 'Fehler beim Laden der Produkte'
        });

    }
}

/*
|--------------------------------------------------------------------------
| Produkt nach ID
|--------------------------------------------------------------------------
*/

async function getProductById(req, res) {

    try {

        const productId = req.params.id;

        const product =
            await Product.getProductById(productId);

        if (!product) {

            return res.status(404).json({
                message: 'Produkt nicht gefunden'
            });

        }

        res.json(product);

    } catch (error) {

        console.error(error);

        res.status(500).json({
            message: 'Fehler beim Laden des Produkts'
        });

    }
}

/*
|--------------------------------------------------------------------------
| Produkte nach Kategorie
|--------------------------------------------------------------------------
*/

async function getProductsByCategory(req, res) {

    try {

        const category =
            req.params.category;

        const products =
            await Product.getProductsByCategory(
                category
            );

        res.json(products);

    } catch (error) {

        console.error(error);

        res.status(500).json({
            message: 'Fehler beim Laden der Kategorie'
        });

    }
}

/*
|--------------------------------------------------------------------------
| Produktsuche
|--------------------------------------------------------------------------
*/

async function searchProducts(req, res) {

    try {

        const search =
            req.query.search;

        if (!search) {

            return res.status(400).json({
                message: 'Suchbegriff fehlt'
            });

        }

        const products =
            await Product.searchProducts(
                search
            );

        res.json(products);

    } catch (error) {

        console.error(error);

        res.status(500).json({
            message: 'Fehler bei der Suche'
        });

    }
}

module.exports = {
    getProducts,
    getProductById,
    getProductsByCategory,
    searchProducts
};
const db = require('../config/db');

/*
|--------------------------------------------------------------------------
| Kategorien laden
|--------------------------------------------------------------------------
*/

async function getCategories(req, res) {

    try {

        const [categories] =
            await db.query(
                `
                SELECT
                    category_id,
                    category_name
                FROM categories
                ORDER BY category_name
                `
            );

        res.json(categories);

    } catch (error) {

        console.error(error);

        res.status(500).json({
            message:
                'Fehler beim Laden der Kategorien.'
        });

    }
}

/*
|--------------------------------------------------------------------------
| Alle Produkte laden
|--------------------------------------------------------------------------
*/

async function getProducts(req, res) {

    try {

        const [products] =
            await db.query(
                `
                SELECT
                    p.*,
                    c.category_name
                FROM products p
                LEFT JOIN categories c
                    ON p.category_id = c.category_id
                ORDER BY p.product_id DESC
                `
            );

        res.json(products);

    } catch (error) {

        console.error(error);

        res.status(500).json({
            message:
                'Fehler beim Laden der Produkte.'
        });

    }
}

/*
|--------------------------------------------------------------------------
| Einzelnes Produkt laden
|--------------------------------------------------------------------------
*/

async function getProductById(req, res) {

    try {

        const { id } = req.params;

        const [products] =
            await db.query(
                `
                SELECT *
                FROM products
                WHERE product_id = ?
                `,
                [id]
            );

        if (products.length === 0) {

            return res.status(404).json({
                message:
                    'Produkt nicht gefunden.'
            });

        }

        res.json(products[0]);

    } catch (error) {

        console.error(error);

        res.status(500).json({
            message:
                'Fehler beim Laden des Produkts.'
        });

    }
}

/*
|--------------------------------------------------------------------------
| Produkt anlegen
|--------------------------------------------------------------------------
*/

async function createProduct(req, res) {

    try {

        const {
            product_name,
            description,
            price,
            stock,
            category_id
        } = req.body;

        if (
            !product_name ||
            !description ||
            !price ||
            !stock ||
            !category_id
        ) {

            return res.status(400).json({
                message:
                    'Bitte alle Felder ausfüllen.'
            });

        }

        let imagePath = null;

        if (req.file) {

            imagePath =
                'images/products/' +
                req.file.filename;

        }

        const [result] =
            await db.query(
                `
                INSERT INTO products
                (
                    product_name,
                    description,
                    price,
                    stock,
                    category_id,
                    image_path
                )
                VALUES
                (
                    ?, ?, ?, ?, ?, ?
                )
                `,
                [
                    product_name,
                    description,
                    price,
                    stock,
                    category_id,
                    imagePath
                ]
            );

        res.status(201).json({

            success: true,

            productId:
                result.insertId,

            message:
                'Produkt erfolgreich angelegt.'

        });

    } catch (error) {

        console.error(error);

        res.status(500).json({
            message:
                'Fehler beim Speichern.'
        });

    }
}

/*
|--------------------------------------------------------------------------
| Produkt bearbeiten
|--------------------------------------------------------------------------
*/

async function updateProduct(req, res) {

    try {

        const { id } =
            req.params;

        const {
            product_name,
            description,
            price,
            stock
        } = req.body;

        await db.query(
            `
            UPDATE products
            SET
                product_name = ?,
                description = ?,
                price = ?,
                stock = ?
            WHERE product_id = ?
            `,
            [
                product_name,
                description,
                price,
                stock,
                id
            ]
        );

        res.json({

            success: true,

            message:
                'Produkt aktualisiert.'

        });

    } catch (error) {

        console.error(error);

        res.status(500).json({
            message:
                'Fehler beim Aktualisieren.'
        });

    }
}

/*
|--------------------------------------------------------------------------
| Produkt löschen
|--------------------------------------------------------------------------
*/

async function deleteProduct(req, res) {

    try {

        const { id } =
            req.params;

        await db.query(
            `
            DELETE FROM products
            WHERE product_id = ?
            `,
            [id]
        );

        res.json({

            success: true,

            message:
                'Produkt gelöscht.'

        });

    } catch (error) {

        console.error(error);

        res.status(500).json({
            message:
                'Fehler beim Löschen.'
        });

    }
}

module.exports = {

    getCategories,
    getProducts,
    getProductById,
    createProduct,
    updateProduct,
    deleteProduct

};
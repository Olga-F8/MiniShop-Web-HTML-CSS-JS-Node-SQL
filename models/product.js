const db = require('../config/db');

/*
|--------------------------------------------------------------------------
| Alle Produkte laden
|--------------------------------------------------------------------------
*/

async function getAllProducts() {

    const [rows] = await db.query(
        `
        SELECT
            p.product_id,
            p.product_name,
            p.description,
            p.price,
            p.stock,
            p.image_path,
            c.category_name
        FROM products p
        JOIN categories c
            ON p.category_id = c.category_id
        ORDER BY p.product_name
        `
    );

    return rows;
}

/*
|--------------------------------------------------------------------------
| Produkt nach ID laden
|--------------------------------------------------------------------------
*/

async function getProductById(productId) {

    const [rows] = await db.query(
        `
        SELECT
            p.product_id,
            p.product_name,
            p.description,
            p.price,
            p.stock,
            p.image_path,
            c.category_name
        FROM products p
        JOIN categories c
            ON p.category_id = c.category_id
        WHERE p.product_id = ?
        `,
        [productId]
    );

    return rows[0];
}

/*
|--------------------------------------------------------------------------
| Produkte nach Kategorie laden
|--------------------------------------------------------------------------
*/

async function getProductsByCategory(categoryName) {

    const [rows] = await db.query(
        `
        SELECT
            p.product_id,
            p.product_name,
            p.description,
            p.price,
            p.stock,
            p.image_path,
            c.category_name
        FROM products p
        JOIN categories c
            ON p.category_id = c.category_id
        WHERE c.category_name = ?
        ORDER BY p.product_name
        `,
        [categoryName]
    );

    return rows;
}

/*
|--------------------------------------------------------------------------
| Produktsuche
|--------------------------------------------------------------------------
*/

async function searchProducts(searchTerm) {

    const [rows] = await db.query(
        `
        SELECT
            p.product_id,
            p.product_name,
            p.description,
            p.price,
            p.stock,
            p.image_path,
            c.category_name
        FROM products p
        JOIN categories c
            ON p.category_id = c.category_id
        WHERE
            p.product_name LIKE ?
            OR
            p.description LIKE ?
        ORDER BY p.product_name
        `,
        [
            `%${searchTerm}%`,
            `%${searchTerm}%`
        ]
    );

    return rows;
}

module.exports = {
    getAllProducts,
    getProductById,
    getProductsByCategory,
    searchProducts
};
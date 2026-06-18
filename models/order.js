const db = require('../config/db');

/*
|--------------------------------------------------------------------------
| Bestellung speichern
|--------------------------------------------------------------------------
*/

async function createOrder(orderData) {

    const connection =
        await db.getConnection();

    try {

        await connection.beginTransaction();

        /*
        --------------------------------------------------------------
        Bestellung speichern
        --------------------------------------------------------------
        */

        const [orderResult] =
            await connection.query(
                `
                INSERT INTO orders
                (
                    user_id,
                    first_name,
                    last_name,
                    email,
                    street,
                    house_number,
                    postal_code,
                    city,
                    country,
                    phone,
                    total_price
                )
                VALUES
                (
                    ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?
                )
                `,
               [
    orderData.user_id,
    orderData.first_name,
    orderData.last_name,
    orderData.email,
    orderData.street,
    orderData.house_number,
    orderData.postal_code,
    orderData.city,
    orderData.country,
    orderData.phone,
    orderData.total_price
]
            );

        const orderId =
            orderResult.insertId;

        /*
--------------------------------------------------------------
Bestellpositionen speichern
--------------------------------------------------------------
*/

for (const item of orderData.items) {

    /*
    ----------------------------------------------------------
    Bestand prüfen
    ----------------------------------------------------------
    */

    const [products] =
        await connection.query(
            `
            SELECT stock
            FROM products
            WHERE product_id = ?
            `,
            [item.product_id]
        );

    if (products.length === 0) {

        throw new Error(
            `Produkt ${item.product_id} nicht gefunden`
        );

    }

    const currentStock =
        products[0].stock;

    if (currentStock < item.quantity) {

        throw new Error(
            `Nicht genügend Bestand vorhanden. Verfügbar: ${currentStock}`
        );

    }

    /*
    ----------------------------------------------------------
    Bestellposition speichern
    ----------------------------------------------------------
    */

    await connection.query(
        `
        INSERT INTO order_items
        (
            order_id,
            product_id,
            quantity,
            price
        )
        VALUES
        (
            ?, ?, ?, ?
        )
        `,
        [
            orderId,
            item.product_id,
            item.quantity,
            item.price
        ]
    );

    /*
    ----------------------------------------------------------
    Bestand reduzieren
    ----------------------------------------------------------
    */

    await connection.query(
        `
        UPDATE products
        SET stock = stock - ?
        WHERE product_id = ?
        `,
        [
            item.quantity,
            item.product_id
        ]
    );

        }

        await connection.commit();

        return {
            success: true,
            orderId
        };

    } catch (error) {

        await connection.rollback();

        throw error;

    } finally {

        connection.release();

    }
}

/*
|--------------------------------------------------------------------------
| Bestellung anhand ID laden
|--------------------------------------------------------------------------
*/

async function getOrderById(orderId) {

    const [orders] =
        await db.query(
            `
            SELECT *
            FROM orders
            WHERE order_id = ?
            `,
            [orderId]
        );

    if (orders.length === 0) {

        return null;
    }

    const [items] =
        await db.query(
            `
            SELECT
                oi.*,
                p.product_name
            FROM order_items oi
            JOIN products p
                ON oi.product_id = p.product_id
            WHERE oi.order_id = ?
            `,
            [orderId]
        );

    return {
        order: orders[0],
        items
    };
}

module.exports = {
    createOrder,
    getOrderById
};
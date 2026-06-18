const Order = require('../models/Order');
const pdfGenerator = require('../utils/pdfGenerator');
/*
|--------------------------------------------------------------------------
| Bestellung erstellen
|--------------------------------------------------------------------------
*/

async function createOrder(req, res) {

    try {

        const {
            first_name,
            last_name,
            email,
            street,
            house_number,
            postal_code,
            city,
            country,
            phone,
            total_price,
            items
        } = req.body;

        /*
        --------------------------------------------------------------
        Validierung
        --------------------------------------------------------------
        */

        if (
            !first_name ||
            !last_name ||
            !email ||
            !street ||
            !house_number ||
            !postal_code ||
            !city ||
            !country ||
            !phone
        ) {

            return res.status(400).json({
                message: 'Bitte alle Felder ausfüllen.'
            });
        }

        if (!items || items.length === 0) {

            return res.status(400).json({
                message: 'Keine Artikel vorhanden.'
            });
        }

        /*
        --------------------------------------------------------------
        Bestellung speichern
        --------------------------------------------------------------
        */

        const orderData = {

            user_id: req.user.user_id,

            first_name,
            last_name,
            email,

            street,
            house_number,
            postal_code,
            city,
            country,
            phone,

            total_price,

            items
        };

        const result =
            await Order.createOrder(orderData);

        const savedOrder =
            await Order.getOrderById(result.orderId);

            await pdfGenerator.generateInvoice(
                savedOrder.order,
                savedOrder.items
        );
        res.status(201).json({

            success: true,

            message:
                'Bestellung erfolgreich gespeichert.',

            orderId:
                result.orderId,

            invoice:
        `/pdf/invoices/invoice_${result.orderId}.pdf`

        });

    } catch (error) {

        console.error(error);

        res.status(500).json({

            success: false,

            message:
                'Fehler beim Speichern der Bestellung.'

        });

    }
}

/*
|--------------------------------------------------------------------------
| Bestellung anhand ID laden
|--------------------------------------------------------------------------
*/

async function getOrder(req, res) {

    try {

        const orderId =
            req.params.id;

        const order =
            await Order.getOrderById(orderId);

        if (!order) {

            return res.status(404).json({

                message:
                    'Bestellung nicht gefunden.'

            });
        }

        res.json(order);

    } catch (error) {

        console.error(error);

        res.status(500).json({

            message:
                'Fehler beim Laden der Bestellung.'

        });

    }
}

module.exports = {
    createOrder,
    getOrder
};
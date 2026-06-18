const PDFDocument = require('pdfkit');
const fs = require('fs');
const path = require('path');

function generateInvoice(order, items) {

    return new Promise((resolve, reject) => {

        try {

            const invoiceFileName =
                `invoice_${order.order_id}.pdf`;

            const invoicePath =
                path.join(
                    __dirname,
                    '..',
                    'pdf',
                    'invoices',
                    invoiceFileName
                );

            const doc =
                new PDFDocument({
                    margin: 50
                });

            const stream =
                fs.createWriteStream(invoicePath);

            doc.pipe(stream);

            /*
            ----------------------------------------------------------
            Kopfbereich
            ----------------------------------------------------------
            */

            doc
                .fontSize(24)
                .text('MiniShop Rechnung', {
                    align: 'center'
                });

            doc.moveDown();

            doc
                .fontSize(12)
                .text(
                    `Rechnungsnummer: ${order.order_id}`
                );

            doc.text(
                `Bestelldatum: ${
                    new Date(order.order_date)
                        .toLocaleDateString('de-DE')
                }`
            );

            doc.moveDown();

            /*
            ----------------------------------------------------------
            Kunde
            ----------------------------------------------------------
            */

            doc
                .fontSize(16)
                .text('Kundendaten');

            doc.moveDown(0.5);

            doc
                .fontSize(12)
                .text(
                    `${order.first_name} ${order.last_name}`
                );

            doc.text(order.street +
                ' ' +
                order.house_number);

            doc.text(
                `${order.postal_code} ${order.city}`
            );

            doc.text(order.email);

            doc.moveDown();

            /*
            ----------------------------------------------------------
            Artikel
            ----------------------------------------------------------
            */

            doc
                .fontSize(16)
                .text('Bestellte Artikel');

            doc.moveDown();

            let total = 0;

            items.forEach(item => {

                const subtotal =
                    item.quantity * item.price;

                total += subtotal;

                doc
                    .fontSize(12)
                    .text(
                        `${item.product_name}`
                    );

                doc.text(
                    `${item.quantity} x ${Number(item.price).toFixed(2)} € = ${subtotal.toFixed(2)} €`
                );

                doc.moveDown(0.5);

            });

            /*
            ----------------------------------------------------------
            Gesamtbetrag
            ----------------------------------------------------------
            */

            doc.moveDown();

            doc
                .fontSize(18)
                .text(
                    `Gesamtbetrag: ${total.toFixed(2)} €`,
                    {
                        align: 'right'
                    }
                );

            doc.moveDown(2);

            doc
                .fontSize(12)
                .text(
                    'Vielen Dank für Ihren Einkauf.',
                    {
                        align: 'center'
                    }
                );

            doc.end();

            stream.on(
                'finish',
                () => resolve(invoicePath)
            );

            stream.on(
                'error',
                reject
            );

        } catch (error) {

            reject(error);

        }

    });
}

module.exports = {
    generateInvoice
};
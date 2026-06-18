const multer = require('multer');
const path = require('path');

/*
|--------------------------------------------------------------------------
| Dateiname bereinigen
|--------------------------------------------------------------------------
*/

function createFileName(productName) {

    return productName
        .trim()
        .toLowerCase()
        .replace(/ä/g, 'ae')
        .replace(/ö/g, 'oe')
        .replace(/ü/g, 'ue')
        .replace(/ß/g, 'ss')
        .replace(/[^a-z0-9]+/g, '_')
        .replace(/^_+|_+$/g, '');
}

/*
|--------------------------------------------------------------------------
| Speicherort
|--------------------------------------------------------------------------
*/

const storage = multer.diskStorage({

    destination: (req, file, cb) => {

        cb(
            null,
            'public/images/products/'
        );

    },

    filename: (req, file, cb) => {

        const productName =
            req.body.product_name || 'produkt';

        const cleanName =
            createFileName(productName);

        const extension =
            path.extname(
                file.originalname
            );

        cb(
            null,
            cleanName + extension
        );

    }

});

/*
|--------------------------------------------------------------------------
| Dateitypen prüfen
|--------------------------------------------------------------------------
*/

const fileFilter = (req, file, cb) => {

    const allowedTypes =
        /jpg|jpeg|png|gif|webp/;

    const extension =
        allowedTypes.test(
            path.extname(
                file.originalname
            ).toLowerCase()
        );

    const mimeType =
        allowedTypes.test(
            file.mimetype
        );

    if (extension && mimeType) {

        return cb(
            null,
            true
        );

    }

    cb(
        new Error(
            'Nur Bilder sind erlaubt (jpg, jpeg, png, gif, webp)'
        )
    );

};

/*
|--------------------------------------------------------------------------
| Multer Export
|--------------------------------------------------------------------------
*/

const upload = multer({

    storage,

    fileFilter,

    limits: {
        fileSize:
            5 * 1024 * 1024
    }

});

module.exports = upload;
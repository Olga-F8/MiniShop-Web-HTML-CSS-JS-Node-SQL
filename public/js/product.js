/*
|--------------------------------------------------------------------------
| Elemente
|--------------------------------------------------------------------------
*/

const productImage =
    document.getElementById('productImage');

const productName =
    document.getElementById('productName');

const productCategory =
    document.getElementById('productCategory');

const productPrice =
    document.getElementById('productPrice');

const productStock =
    document.getElementById('productStock');

const productDescription =
    document.getElementById('productDescription');

const addToCartBtn =
    document.getElementById('addToCartBtn');

/*
|--------------------------------------------------------------------------
| Produkt-ID aus URL lesen
|--------------------------------------------------------------------------
*/

const params =
    new URLSearchParams(
        window.location.search
    );

const productId =
    params.get('id');

let currentProduct = null;

/*
|--------------------------------------------------------------------------
| Produkt laden
|--------------------------------------------------------------------------
*/

async function loadProduct() {

    try {

        if (!productId) {

            alert('Keine Produkt-ID angegeben.');

            return;
        }

        const response =
            await fetch(
                `/products/${productId}`
            );

        if (!response.ok) {

            throw new Error(
                'Produkt nicht gefunden'
            );
        }

        const product =
            await response.json();

        currentProduct = product;

        displayProduct(product);

    } catch (error) {

        console.error(error);

        alert(
            'Fehler beim Laden des Produkts.'
        );

    }
}

/*
|--------------------------------------------------------------------------
| Produkt anzeigen
|--------------------------------------------------------------------------
*/

function displayProduct(product) {

    productName.textContent =
        product.product_name;

    productCategory.textContent =
        product.category_name;

    productPrice.textContent =
        `${Number(product.price).toFixed(2)} €`;

    productStock.textContent =
        `Bestand: ${product.stock}`;

    productDescription.textContent =
        product.description;

    if (product.image_path) {

        productImage.src =
            '/' + product.image_path;
    }
}

/*
|--------------------------------------------------------------------------
| Warenkorb laden
|--------------------------------------------------------------------------
*/

function getCart() {

    const cart =
        localStorage.getItem('cart');

    return cart
        ? JSON.parse(cart)
        : [];
}

/*
|--------------------------------------------------------------------------
| Warenkorb speichern
|--------------------------------------------------------------------------
*/

function saveCart(cart) {

    localStorage.setItem(
        'cart',
        JSON.stringify(cart)
    );
}

/*
|--------------------------------------------------------------------------
| Produkt hinzufügen
|--------------------------------------------------------------------------
*/

function addToCart() {

    if (!currentProduct) {
        return;
    }

    const cart =
        getCart();

    const existingItem =
        cart.find(item =>
            item.product_id ===
            currentProduct.product_id
        );

    if (existingItem) {

        existingItem.quantity += 1;

    } else {

        cart.push({
            product_id:
                currentProduct.product_id,

            product_name:
                currentProduct.product_name,

            price:
                Number(currentProduct.price),

            image_path:
                currentProduct.image_path,

            quantity: 1
        });
    }

    saveCart(cart);

    alert(
        'Produkt wurde dem Warenkorb hinzugefügt.'
    );
}

/*
|--------------------------------------------------------------------------
| Event
|--------------------------------------------------------------------------
*/

addToCartBtn.addEventListener(
    'click',
    addToCart
);

/*
|--------------------------------------------------------------------------
| Start
|--------------------------------------------------------------------------
*/

loadProduct();
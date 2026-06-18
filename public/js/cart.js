/*
|--------------------------------------------------------------------------
| Elemente
|--------------------------------------------------------------------------
*/

const cartItemsContainer =
    document.getElementById('cartItems');

const totalPriceElement =
    document.getElementById('totalPrice');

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
| Gesamtpreis berechnen
|--------------------------------------------------------------------------
*/

function calculateTotal(cart) {

    let total = 0;

    cart.forEach(item => {

        total +=
            item.price * item.quantity;

    });

    return total;
}

/*
|--------------------------------------------------------------------------
| Menge erhöhen
|--------------------------------------------------------------------------
*/

function increaseQuantity(productId) {

    const cart = getCart();

    const item = cart.find(
        product =>
            product.product_id === productId
    );

    if (item) {

        item.quantity++;

        saveCart(cart);

        renderCart();
    }
}

/*
|--------------------------------------------------------------------------
| Menge verringern
|--------------------------------------------------------------------------
*/

function decreaseQuantity(productId) {

    let cart = getCart();

    const item = cart.find(
        product =>
            product.product_id === productId
    );

    if (!item) {
        return;
    }

    item.quantity--;

    if (item.quantity <= 0) {

        cart = cart.filter(
            product =>
                product.product_id !== productId
        );
    }

    saveCart(cart);

    renderCart();
}

/*
|--------------------------------------------------------------------------
| Artikel löschen
|--------------------------------------------------------------------------
*/

function removeItem(productId) {

    const cart =
        getCart().filter(
            product =>
                product.product_id !== productId
        );

    saveCart(cart);

    renderCart();
}

/*
|--------------------------------------------------------------------------
| Warenkorb anzeigen
|--------------------------------------------------------------------------
*/

function renderCart() {

    const cart = getCart();

    cartItemsContainer.innerHTML = '';

    if (cart.length === 0) {

        cartItemsContainer.innerHTML = `
            <div class="empty-cart">
                <p>
                    Ihr Warenkorb ist leer.
                </p>
            </div>
        `;

        totalPriceElement.textContent =
            '0.00 €';

        return;
    }

    cart.forEach(item => {

        const imagePath =
            item.image_path
                ? '/' + item.image_path
                : '/images/no-image.png';

        const article =
            document.createElement('div');

        article.classList.add(
            'cart-item'
        );

        article.innerHTML = `

            <img
                src="${imagePath}"
                alt="${item.product_name}"
                class="cart-image"
            >

            <div class="cart-info">

                <div class="cart-name">
                    ${item.product_name}
                </div>

                <div class="cart-price">
                    ${item.price.toFixed(2)} €
                </div>

            </div>

            <div class="quantity-controls">

                <button
                    class="quantity-btn"
                    onclick="decreaseQuantity(${item.product_id})"
                >
                    -
                </button>

                <span class="quantity-value">
                    ${item.quantity}
                </span>

                <button
                    class="quantity-btn"
                    onclick="increaseQuantity(${item.product_id})"
                >
                    +
                </button>

            </div>

            <button
                class="delete-btn"
                onclick="removeItem(${item.product_id})"
            >
                Löschen
            </button>

        `;

        cartItemsContainer.appendChild(
            article
        );

    });

    const total =
        calculateTotal(cart);

    totalPriceElement.textContent =
        `${total.toFixed(2)} €`;
}

/*
|--------------------------------------------------------------------------
| Start
|--------------------------------------------------------------------------
*/

renderCart();
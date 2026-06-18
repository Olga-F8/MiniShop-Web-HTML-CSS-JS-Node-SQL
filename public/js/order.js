/*
|--------------------------------------------------------------------------
| Elemente
|--------------------------------------------------------------------------
*/

const orderItems =
    document.getElementById('orderItems');

const orderTotal =
    document.getElementById('orderTotal');

const orderForm =
    document.getElementById('orderForm');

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
| Gesamtpreis
|--------------------------------------------------------------------------
*/

function calculateTotal(cart) {

    return cart.reduce(
        (sum, item) =>
            sum + (item.price * item.quantity),
        0
    );
}

/*
|--------------------------------------------------------------------------
| Bestellübersicht anzeigen
|--------------------------------------------------------------------------
*/

function renderOrderSummary() {

    const cart = getCart();

    orderItems.innerHTML = '';

    if (cart.length === 0) {

        orderItems.innerHTML = `
            <p>Keine Artikel im Warenkorb.</p>
        `;

        orderTotal.textContent =
            '0.00 €';

        return;
    }

    cart.forEach(item => {

        const div =
            document.createElement('div');

        div.classList.add('order-item');

        div.innerHTML = `
            <div class="order-item-name">
                ${item.product_name}
            </div>

            <div class="order-item-price">
                ${item.quantity} ×
                ${item.price.toFixed(2)} €
            </div>
        `;

        orderItems.appendChild(div);

    });

    const total =
        calculateTotal(cart);

    orderTotal.textContent =
        `${total.toFixed(2)} €`;
}

/*
|--------------------------------------------------------------------------
| Bestellung absenden
|--------------------------------------------------------------------------
*/

async function submitOrder(event) {

    event.preventDefault();

    const cart = getCart();

    if (cart.length === 0) {

        alert(
            'Der Warenkorb ist leer.'
        );

        return;
    }

    const orderData = {

        first_name:
            document.getElementById('firstName').value,

        last_name:
            document.getElementById('lastName').value,

        email:
            document.getElementById('email').value,

        street:
            document.getElementById('street').value,

        house_number:
            document.getElementById('houseNumber').value,

        postal_code:
            document.getElementById('postalCode').value,

        city:
            document.getElementById('city').value,

        country:
            document.getElementById('country').value,

        phone:
            document.getElementById('phone').value,

        total_price:
            calculateTotal(cart),

        items: cart
    };

    try {

        const response =
            await fetch(
                '/orders',
                {
                    method: 'POST',

                    headers: {
                        'Content-Type':
                            'application/json'
                    },

                    body: JSON.stringify(
                        orderData
                    )
                }
            );

        const result =
            await response.json();

        if (!response.ok) {

            throw new Error(
                result.message ||
                'Fehler bei der Bestellung'
            );
        }

        alert(
            'Bestellung erfolgreich gespeichert.'
        );

        localStorage.removeItem('cart');

if (result.invoice) {

    window.open(
        result.invoice,
        '_blank'
    );
}

window.location.href =
    '/minishop';

    } catch (error) {

        console.error(error);

        alert(error.message);

    }
}

/*
|--------------------------------------------------------------------------
| Events
|--------------------------------------------------------------------------
*/

orderForm.addEventListener(
    'submit',
    submitOrder
);

/*
|--------------------------------------------------------------------------
| Start
|--------------------------------------------------------------------------
*/

renderOrderSummary();
const productContainer =
    document.getElementById('productContainer');

const searchInput =
    document.getElementById('searchInput');

const categoryFilter =
    document.getElementById('categoryFilter');

const searchButton =
    document.getElementById('searchButton');

let allProducts = [];

/*
|--------------------------------------------------------------------------
| Produkte laden
|--------------------------------------------------------------------------
*/

async function loadProducts() {

    try {

        const response =
            await fetch('/products');

        const products =
            await response.json();

        allProducts = products;

        renderProducts(products);

    } catch (error) {

        console.error(
            'Fehler beim Laden der Produkte:',
            error
        );

    }
}

/*
|--------------------------------------------------------------------------
| Produkte anzeigen
|--------------------------------------------------------------------------
*/

function renderProducts(products) {

    productContainer.innerHTML = '';

    if (products.length === 0) {

        productContainer.innerHTML =
            `
            <div class="no-products">
                Keine Produkte gefunden.
            </div>
            `;

        return;
    }

    products.forEach(product => {

        const imagePath =
            product.image_path
                ? '/' + product.image_path
                : '/images/no-image.png';

        const card = document.createElement('div');

        card.classList.add('product-card');

        card.innerHTML = `
        
            <img
                src="${imagePath}"
                alt="${product.product_name}"
                class="product-image"
            >

            <div class="product-info">

                <div class="product-name">
                    ${product.product_name}
                </div>

                <div class="product-category">
                    ${product.category_name}
                </div>

                <div class="product-price">
                    ${Number(product.price).toFixed(2)} €
                </div>

                <div class="product-stock">
                    Bestand: ${product.stock}
                </div>

                <a
                    href="/articleDetails?id=${product.product_id}"
                    class="product-button"
                >
                    Details
                </a>

            </div>
        `;

        productContainer.appendChild(card);

    });
}

/*
|--------------------------------------------------------------------------
| Suche
|--------------------------------------------------------------------------
*/

function searchProducts() {

    const searchText =
        searchInput.value
            .toLowerCase()
            .trim();

    const category =
        categoryFilter.value;

    let filteredProducts =
        [...allProducts];

    if (searchText !== '') {

        filteredProducts =
            filteredProducts.filter(product =>

                product.product_name
                    .toLowerCase()
                    .includes(searchText)

                ||

                product.description
                    .toLowerCase()
                    .includes(searchText)
            );
    }

    if (category !== '') {

        filteredProducts =
            filteredProducts.filter(product =>

                product.category_name === category

            );
    }

    renderProducts(filteredProducts);
}

/*
|--------------------------------------------------------------------------
| Events
|--------------------------------------------------------------------------
*/

searchButton.addEventListener(
    'click',
    searchProducts
);

searchInput.addEventListener(
    'keyup',
    searchProducts
);

categoryFilter.addEventListener(
    'change',
    searchProducts
);

/*
|--------------------------------------------------------------------------
| Start
|--------------------------------------------------------------------------
*/

loadProducts();
/*
|--------------------------------------------------------------------------
| Elemente
|--------------------------------------------------------------------------
*/

const productForm =
    document.getElementById(
        'productForm'
    );

const editProductForm =
    document.getElementById(
        'editProductForm'
    );

const categorySelect =
    document.getElementById(
        'categoryId'
    );

const productsContainer =
    document.getElementById(
        'productsContainer'
    );

const editModal =
    document.getElementById(
        'editModal'
    );

const closeModalBtn =
    document.getElementById(
        'closeModal'
    );

/*
|--------------------------------------------------------------------------
| Initialisierung
|--------------------------------------------------------------------------
*/

document.addEventListener(
    'DOMContentLoaded',
    () => {

        loadCategories();
        loadProducts();

    }
);

/*
|--------------------------------------------------------------------------
| Kategorien laden
|--------------------------------------------------------------------------
*/

async function loadCategories() {

    try {

        const response =
            await fetch(
                '/admin/categories'
            );

        const categories =
            await response.json();

        categorySelect.innerHTML =
            `
            <option value="">
                Kategorie auswählen
            </option>
            `;

        categories.forEach(category => {

            categorySelect.innerHTML +=
                `
                <option value="${category.category_id}">
                    ${category.category_name}
                </option>
                `;

        });

    } catch (error) {

        console.error(error);

    }
}

/*
|--------------------------------------------------------------------------
| Produkte laden
|--------------------------------------------------------------------------
*/

async function loadProducts() {

    try {

        const response =
            await fetch(
                '/admin/products'
            );

        const products =
            await response.json();

        renderProducts(products);

    } catch (error) {

        console.error(error);

    }
}

/*
|--------------------------------------------------------------------------
| Produkte rendern
|--------------------------------------------------------------------------
*/

function renderProducts(products) {

    productsContainer.innerHTML = '';

    products.forEach(product => {

        const imagePath =
            product.image_path
                ? product.image_path
                : '/images/no-image.png';

        let stockClass =
            'stock-ok';

        if (product.stock <= 5) {
            stockClass =
                'stock-low';
        }

        if (product.stock <= 0) {
            stockClass =
                'stock-empty';
        }

        productsContainer.innerHTML +=
            `
            <div class="product-card">

                <img
                    src="${imagePath}"
                    alt="${product.product_name}"
                    class="product-image"
                >

                <div class="product-content">

                    <div class="product-title">
                        ${product.product_name}
                    </div>

                    <div class="product-description">
                        ${product.description}
                    </div>

                    <div class="product-price">
                        ${Number(product.price).toFixed(2)} €
                    </div>

                    <div class="product-stock ${stockClass}">
                        Bestand:
                        ${product.stock}
                    </div>

                    <div class="card-actions">

                        <button
                            class="edit-btn"
                            onclick="openEditModal(${product.product_id})"
                        >
                            Bearbeiten
                        </button>

                        <button
                            class="delete-btn"
                            onclick="deleteProduct(${product.product_id})"
                        >
                            Löschen
                        </button>

                    </div>

                </div>

            </div>
            `;

    });

}

/*
|--------------------------------------------------------------------------
| Produkt speichern
|--------------------------------------------------------------------------
*/

productForm.addEventListener(
    'submit',
    saveProduct
);

async function saveProduct(event) {

    event.preventDefault();

    const formData =
        new FormData();

    formData.append(
        'product_name',
        document.getElementById(
            'productName'
        ).value
    );

    formData.append(
        'description',
        document.getElementById(
            'description'
        ).value
    );

    formData.append(
        'price',
        document.getElementById(
            'price'
        ).value
    );

    formData.append(
        'stock',
        document.getElementById(
            'stock'
        ).value
    );

    formData.append(
        'category_id',
        document.getElementById(
            'categoryId'
        ).value
    );

    formData.append(
        'image',
        document.getElementById(
            'productImage'
        ).files[0]
    );

    try {

        const response =
            await fetch(
                '/admin/products',
                {
                    method: 'POST',
                    body: formData
                }
            );

        const result =
            await response.json();

        if (!response.ok) {

            throw new Error(
                result.message
            );

        }

        alert(
            'Produkt gespeichert.'
        );

        productForm.reset();

        loadProducts();

    } catch (error) {

        alert(error.message);

    }
}

/*
|--------------------------------------------------------------------------
| Produkt löschen
|--------------------------------------------------------------------------
*/

async function deleteProduct(productId) {

    const confirmed =
        confirm(
            'Produkt wirklich löschen?'
        );

    if (!confirmed) {
        return;
    }

    try {

        const response =
            await fetch(
                `/admin/products/${productId}`,
                {
                    method: 'DELETE'
                }
            );

        const result =
            await response.json();

        if (!response.ok) {

            throw new Error(
                result.message
            );

        }

        loadProducts();

    } catch (error) {

        alert(error.message);

    }
}

/*
|--------------------------------------------------------------------------
| Bearbeiten Modal öffnen
|--------------------------------------------------------------------------
*/

async function openEditModal(productId) {

    try {

        const response =
            await fetch(
                `/admin/products/${productId}`
            );

        const product =
            await response.json();

        document.getElementById(
            'editProductId'
        ).value =
            product.product_id;

        document.getElementById(
            'editProductName'
        ).value =
            product.product_name;

        document.getElementById(
            'editDescription'
        ).value =
            product.description;

        document.getElementById(
            'editPrice'
        ).value =
            product.price;

        document.getElementById(
            'editStock'
        ).value =
            product.stock;

        editModal.style.display =
            'flex';

    } catch (error) {

        console.error(error);

    }
}

/*
|--------------------------------------------------------------------------
| Modal schließen
|--------------------------------------------------------------------------
*/

closeModalBtn.addEventListener(
    'click',
    () => {

        editModal.style.display =
            'none';

    }
);

/*
|--------------------------------------------------------------------------
| Produkt aktualisieren
|--------------------------------------------------------------------------
*/

editProductForm.addEventListener(
    'submit',
    updateProduct
);

async function updateProduct(event) {

    event.preventDefault();

    const productId =
        document.getElementById(
            'editProductId'
        ).value;

    try {

        const response =
            await fetch(
                `/admin/products/${productId}`,
                {
                    method: 'PUT',

                    headers: {
                        'Content-Type':
                            'application/json'
                    },

                    body: JSON.stringify({

                        product_name:
                            document.getElementById(
                                'editProductName'
                            ).value,

                        description:
                            document.getElementById(
                                'editDescription'
                            ).value,

                        price:
                            document.getElementById(
                                'editPrice'
                            ).value,

                        stock:
                            document.getElementById(
                                'editStock'
                            ).value

                    })
                }
            );

        const result =
            await response.json();

        if (!response.ok) {

            throw new Error(
                result.message
            );

        }

        editModal.style.display =
            'none';

        loadProducts();

    } catch (error) {

        alert(error.message);

    }
}
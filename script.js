
// ======================================
// GENZ TRENDS - SHOPPING CART
// ======================================

// Get cart from browser storage
let cart = JSON.parse(localStorage.getItem("genzCart")) || [];

// Save cart
function saveCart() {
    localStorage.setItem("genzCart", JSON.stringify(cart));
    updateCartCount();
}

// Update cart count in header
function updateCartCount() {
    const cartIcons = document.querySelectorAll(".cart-icon");

    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);

    cartIcons.forEach(icon => {
        let count = icon.querySelector(".cart-count");

        if (!count) {
            count = document.createElement("span");
            count.className = "cart-count";
            icon.appendChild(count);
        }

        count.textContent = totalItems;
    });
}

// Add product to cart
function addToCart(button) {
    const card = button.closest(".card, .featured-card");

    if (!card) return;

    const image = card.querySelector("img");
    const name = card.querySelector("h3");
    const priceElement = card.querySelector(".price, p");

    if (!image || !name || !priceElement) return;

    const price = Number(
        priceElement.textContent.replace(/[^\d.]/g, "")
    );

    if (!price || !image.getAttribute("src")) {
        alert("Product information is missing.");
        return;
    }

    const product = {
        id: image.getAttribute("src"),
        name: name.textContent.trim(),
        image: image.getAttribute("src"),
        price: price
    };

    const existingProduct = cart.find(item => item.id === product.id);

    if (existingProduct) {
        existingProduct.quantity++;
    } else {
        cart.push({
            ...product,
            quantity: 1
        });
    }

    saveCart();
    alert(product.name + " added to cart!");
}

// Handle Add to Cart buttons
document.querySelectorAll(".cart").forEach(button => {
    button.addEventListener("click", () => {
        addToCart(button);
    });
});

// Make Buy Now add the product and open cart
document.querySelectorAll(".buy").forEach(button => {
    button.addEventListener("click", () => {
        addToCart(button);
        window.location.href = "cart.html";
    });
});

// Make cart icons clickable
document.querySelectorAll(".cart-icon").forEach(icon => {
    icon.addEventListener("click", () => {
        window.location.href = "cart.html";
    });
});

// Display the current cart count
updateCartCount();


// ======================================
// DISPLAY CART PAGE
// ======================================

function displayCart() {
    const container = document.getElementById("cart-container");

    if (!container) return;

    if (cart.length === 0) {
        container.innerHTML = `
            <div class="empty-cart">
                <i class="fas fa-shopping-cart"></i>
                <h2>Your cart is empty!</h2>
                <p>Looks like you haven't added anything yet.</p>
                <a href="men.html" class="shop-btn">Continue Shopping</a>
            </div>
        `;
        return;
    }

    let total = 0;

    let html = `
        <div class="cart-items">
            <div class="cart-heading">
                <span>Product</span>
                <span>Price</span>
                <span>Quantity</span>
                <span>Subtotal</span>
                <span>Action</span>
            </div>
    `;

    cart.forEach((item, index) => {
        const subtotal = item.price * item.quantity;
        total += subtotal;

        html += `
            <div class="cart-row">
                <div class="cart-product">
                    <img src="${item.image}" alt="${item.name}">
                    <h3>${item.name}</h3>
                </div>

                <span>₹${item.price.toLocaleString("en-IN")}</span>

                <div class="quantity-control">
                    <button onclick="changeQuantity(${index}, -1)">-</button>
                    <span>${item.quantity}</span>
                    <button onclick="changeQuantity(${index}, 1)">+</button>
                </div>

                <strong>₹${subtotal.toLocaleString("en-IN")}</strong>

                <button class="remove-btn"
                        onclick="removeItem(${index})">
                    <i class="fas fa-trash"></i>
                </button>
            </div>
        `;
    });

    html += `
        </div>

        <div class="cart-summary">
            <h2>Cart Summary</h2>
            <p>Total Items: ${cart.reduce((sum, item) => sum + item.quantity, 0)}</p>
            <h3>Total Amount: ₹${total.toLocaleString("en-IN")}</h3>
            <a href="men.html" class="continue-btn">Continue Shopping</a>
            <button class="checkout-btn" onclick="checkout()">
                Proceed to Checkout
            </button>
        </div>
    `;

    container.innerHTML = html;
}

// Change product quantity
function changeQuantity(index, change) {
    cart[index].quantity += change;

    if (cart[index].quantity <= 0) {
        cart.splice(index, 1);
    }

    saveCart();
    displayCart();
}

// Remove product
function removeItem(index) {
    cart.splice(index, 1);

    saveCart();
    displayCart();
}

// Temporary checkout action
function checkout() {
    alert("Checkout will be available after we build the order system.");
}

// Show cart when cart page opens
displayCart();


/* PRODUCT SEARCH AND PRICE FILTER */

const searchInput = document.getElementById("searchInput");
const priceFilter = document.getElementById("priceFilter");

function filterProducts() {
    const cards = document.querySelectorAll(".products .card");

    if (!searchInput || !priceFilter || cards.length === 0) {
        return;
    }

    const searchText = searchInput.value.toLowerCase();
    const maxPrice = priceFilter.value;

    let visibleCount = 0;

    cards.forEach(card => {
        const name = card.querySelector("h3")?.textContent.toLowerCase() || "";
        const priceText = card.querySelector(".price")?.textContent || "";
        const price = Number(priceText.replace(/[^\d.]/g, ""));

        const matchesName = name.includes(searchText);
        const matchesPrice = maxPrice === "all" || price < Number(maxPrice);

        if (matchesName && matchesPrice) {
            card.style.display = "";
            visibleCount++;
        } else {
            card.style.display = "none";
        }
    });

    let message = document.getElementById("noProductsMessage");

    if (!message) {
        message = document.createElement("p");
        message.id = "noProductsMessage";
        message.className = "no-products";

        document.querySelector(".products").appendChild(message);
    }

    message.textContent = visibleCount === 0
        ? "No products found!"
        : "";

    message.style.display = visibleCount === 0 ? "block" : "none";
}

if (searchInput && priceFilter) {
    searchInput.addEventListener("input", filterProducts);
    priceFilter.addEventListener("change", filterProducts);
}

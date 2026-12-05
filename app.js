
/* =========================
   PRODUCT DATABASE
========================= */


const products = [

    {
        id: 1,
        name: "Strawberry Bliss",
        category: "fruit",
        price: 3500,
        description: "Creamy yoghurt with delicious strawberry flavour.",
        image: "https://images.unsplash.com/photo-1488477181946-6428a0291777?auto=format&fit=crop&w=700&q=85",
        tag: "Bestseller"
    },

    {
        id: 2,
        name: "Vanilla Delight",
        category: "classic",
        price: 3000,
        description: "Smooth and creamy vanilla yoghurt.",
        image: "https://images.unsplash.com/photo-1570197788417-0e82375c9371?auto=format&fit=crop&w=700&q=85",
        tag: "Classic"
    },

    {
        id: 3,
        name: "Blueberry Fresh",
        category: "fruit",
        price: 4000,
        description: "A refreshing blueberry yoghurt experience.",
        image: "https://images.unsplash.com/photo-1534483509719-3feaee7c30da?auto=format&fit=crop&w=700&q=85",
        tag: "New"
    },

    {
        id: 4,
        name: "Natural Classic",
        category: "classic",
        price: 2800,
        description: "Simple, smooth and delicious natural yoghurt.",
        image: "https://images.unsplash.com/photo-1488477181946-6428a0291777?auto=format&fit=crop&w=700&q=85",
        tag: "Classic"
    },

    {
        id: 5,
        name: "Mixed Berry",
        category: "fruit",
        price: 4500,
        description: "A delicious blend of mixed berry flavours.",
        image: "https://images.unsplash.com/photo-1490474418585-ba9bad8fd0ea?auto=format&fit=crop&w=700&q=85",
        tag: "Popular"
    },

    {
        id: 6,
        name: "Creamy Vanilla",
        category: "classic",
        price: 3500,
        description: "Extra smooth vanilla goodness in every sip.",
       image: "https://snapcalorie-webflow-website.s3.us-east-2.amazonaws.com/media/food_pics_v2/vanilla_yogurt.jpg",
        tag: "Favourite"
    },

    {
        id: 7,
        name: "Mango Paradise",
        category: "fruit",
        price: 3800,
        description: "A tropical yoghurt with a delicious mango taste.",
        image: "https://images.unsplash.com/photo-1511690743698-d9d85f2fbf38?auto=format&fit=crop&w=700&q=85",
        tag: "Tropical"
    },

    {
        id: 8,
        name: "Peach Delight",
        category: "fruit",
        price: 3800,
        description: "Smooth yoghurt with sweet peach flavour.",
        image: "https://images.unsplash.com/photo-1490474418585-ba9bad8fd0ea?auto=format&fit=crop&w=700&q=85",
        tag: "Fresh"
    },

    {
        id: 9,
        name: "Honey Cream",
        category: "special",
        price: 4200,
        description: "A creamy blend with a touch of honey.",
        image: "https://images.unsplash.com/photo-1488477181946-6428a0291777?auto=format&fit=crop&w=700&q=85",
        tag: "Special"
    },

    {
        id: 10,
        name: "Tropical Fusion",
        category: "special",
        price: 4800,
        description: "A refreshing combination of tropical flavours.",
        image: "https://images.unsplash.com/photo-1511690743698-d9d85f2fbf38?auto=format&fit=crop&w=700&q=85",
        tag: "Special"
    },

    {
        id: 11,
        name: "Coconut Cream",
        category: "special",
        price: 4000,
        description: "A smooth and creamy coconut-inspired blend.",
        image: "https://images.unsplash.com/photo-1570197788417-0e82375c9371?auto=format&fit=crop&w=700&q=85",
        tag: "New"
    },

    {
        id: 12,
        name: "Raspberry Rush",
        category: "fruit",
        price: 4300,
        description: "A fruity yoghurt with a raspberry-inspired taste.",
        image: "https://images.unsplash.com/photo-1490474418585-ba9bad8fd0ea?auto=format&fit=crop&w=700&q=85",
        tag: "Popular"
    },

    {
        id: 13,
        name: "Choco Cream",
        category: "special",
        price: 4500,
        description: "A rich chocolate-inspired yoghurt treat.",
        image: "https://images.unsplash.com/photo-1488477181946-6428a0291777?auto=format&fit=crop&w=700&q=85",
        tag: "Special"
    },

    {
        id: 14,
        name: "Greek Style",
        category: "classic",
        price: 5000,
        description: "A thick and creamy Greek-style yoghurt.",
       image: "https://images.unsplash.com/photo-1570197788417-0e82375c9371?auto=format&fit=crop&w=700&q=85",
        tag: "Premium"
    },

    {
        id: 15,
        name: "Berry Medley",
        category: "special",
        price: 5000,
        description: "A delightful combination of berry-inspired flavours.",
        image: "https://images.unsplash.com/photo-1534483509719-3feaee7c30da?auto=format&fit=crop&w=700&q=85",
        tag: "Premium"
    }

];



/* =========================
   ELEMENTS
========================= */

const productGrid = document.getElementById("productGrid");
const filterButtons = document.querySelectorAll(".filter-btn");

const cartPanel = document.getElementById("cartPanel");
const overlay = document.getElementById("overlay");

const cartItems = document.getElementById("cartItems");
const cartCount = document.getElementById("cartCount");
const cartTotal = document.getElementById("cartTotal");

const checkoutModal = document.getElementById("checkoutModal");
const checkoutTotal = document.getElementById("checkoutTotal");

const toast = document.getElementById("toast");

let cart = JSON.parse(localStorage.getItem("ogurtCart")) || [];


/* =========================
   CURRENCY FORMAT
========================= */

function formatPrice(price) {
    return new Intl.NumberFormat("en-NG", {
        style: "currency",
        currency: "NGN",
        maximumFractionDigits: 0
    }).format(price);
}


/* =========================
   DISPLAY PRODUCTS
========================= */


let currentFilter = "all";

function displayProducts() {

    const searchTerm = document
        .getElementById("productSearch")
        .value
        .toLowerCase()
        .trim();

    const sortValue = document
        .getElementById("sortProducts")
        .value;

    let filteredProducts = products.filter(product => {

        const matchesCategory =
            currentFilter === "all" ||
            product.category === currentFilter;

        const matchesSearch =
            product.name.toLowerCase().includes(searchTerm) ||
            product.description.toLowerCase().includes(searchTerm);

        return matchesCategory && matchesSearch;

    });

    if (sortValue === "low-high") {
        filteredProducts.sort((a, b) => a.price - b.price);
    }

    if (sortValue === "high-low") {
        filteredProducts.sort((a, b) => b.price - a.price);
    }

    if (sortValue === "name") {
        filteredProducts.sort((a, b) =>
            a.name.localeCompare(b.name)
        );
    }

    if (filteredProducts.length === 0) {

        productGrid.innerHTML = `
            <div class="no-products">
                <h3>No products found</h3>
                <p>Try searching for another flavour.</p>
            </div>
        `;

        return;
    }

    productGrid.innerHTML = filteredProducts.map(product => {

        return `
            <div class="product-card">

                <div class="product-image">

                    <img src="${product.image}"
                         alt="${product.name}"
                         loading="lazy">

                    <span class="product-tag">${product.tag}</span>

                </div>

                <div class="product-info">

                    <h3>${product.name}</h3>

                    <p class="product-description">
                        ${product.description}
                    </p>

                    <div class="product-bottom">

                        <span class="product-price">
                            ${formatPrice(product.price)}
                        </span>

                        <button
                            class="add-btn"
                            onclick="addToCart(${product.id})">
                            + Add to Bag
                        </button>

                    </div>

                </div>

            </div>
        `;

    }).join("");

}


/* CATEGORY FILTERS */

filterButtons.forEach(button => {

    button.addEventListener("click", () => {

        filterButtons.forEach(btn =>
            btn.classList.remove("active")
        );

        button.classList.add("active");

        currentFilter = button.dataset.filter;

        displayProducts();

    });

});


/* SEARCH */

document.getElementById("productSearch")
    .addEventListener("input", displayProducts);


/* SORTING */

document.getElementById("sortProducts")
    .addEventListener("change", displayProducts);



/* =========================
   FILTER PRODUCTS
========================= */

filterButtons.forEach(button => {

    button.addEventListener("click", () => {

        filterButtons.forEach(btn => {
            btn.classList.remove("active");
        });

        button.classList.add("active");

        const category = button.dataset.filter;

        displayProducts(category);

    });

});


/* =========================
   SAVE CART
========================= */

function saveCart() {

    localStorage.setItem("ogurtCart", JSON.stringify(cart));

    updateCart();

}


/* =========================
   ADD TO CART
========================= */

function addToCart(productId) {

    const product = products.find(item => item.id === productId);

    if (!product) return;

    const existingItem = cart.find(item => item.id === productId);

    if (existingItem) {

        existingItem.quantity++;

    } else {

        cart.push({
            ...product,
            quantity: 1
        });

    }

    saveCart();

    showToast(`${product.name} added to your bag!`);

}


/* =========================
   UPDATE CART
========================= */

function updateCart() {

    const totalQuantity = cart.reduce((total, item) => {
        return total + item.quantity;
    }, 0);

    const totalPrice = cart.reduce((total, item) => {
        return total + (item.price * item.quantity);
    }, 0);

    cartCount.textContent = totalQuantity;

    cartTotal.textContent = formatPrice(totalPrice);

    checkoutTotal.textContent = formatPrice(totalPrice);

    if (cart.length === 0) {

        cartItems.innerHTML = `
            <div class="empty-cart">
                <p>Your shopping bag is empty.</p>
                <p>Explore our delicious products!</p>
            </div>
        `;

        return;

    }

    cartItems.innerHTML = cart.map(item => {

        return `
            <div class="cart-item">

                <img src="${item.image}" alt="${item.name}">

                <div class="cart-item-details">

                    <h3>${item.name}</h3>

                    <p>${formatPrice(item.price * item.quantity)}</p>

                    <div class="quantity-controls">

                        <button onclick="changeQuantity(${item.id}, -1)">
                            -
                        </button>

                        <span>${item.quantity}</span>

                        <button onclick="changeQuantity(${item.id}, 1)">
                            +
                        </button>

                    </div>

                    <button
                        class="remove-item"
                        onclick="removeFromCart(${item.id})">
                        Remove
                    </button>

                </div>

            </div>
        `;

    }).join("");

}


/* =========================
   CHANGE QUANTITY
========================= */

function changeQuantity(productId, change) {

    const item = cart.find(item => item.id === productId);

    if (!item) return;

    item.quantity += change;

    if (item.quantity <= 0) {

        removeFromCart(productId);

    } else {

        saveCart();

    }

}


/* =========================
   REMOVE FROM CART
========================= */

function removeFromCart(productId) {

    cart = cart.filter(item => item.id !== productId);

    saveCart();

    showToast("Product removed from your bag.");

}


/* =========================
   CART OPEN AND CLOSE
========================= */

function openCart() {

    cartPanel.classList.add("active");
    overlay.classList.add("active");

}

function closeCart() {

    cartPanel.classList.remove("active");
    overlay.classList.remove("active");

}

document.getElementById("openCart").addEventListener("click", openCart);

document.getElementById("closeCart").addEventListener("click", closeCart);

overlay.addEventListener("click", closeCart);


/* =========================
   CHECKOUT
========================= */

document.getElementById("checkoutBtn").addEventListener("click", () => {

    if (cart.length === 0) {

        showToast("Your shopping bag is empty!");

        return;

    }

    closeCart();

    checkoutModal.classList.add("active");

});


document.getElementById("closeCheckout").addEventListener("click", () => {

    checkoutModal.classList.remove("active");

});


/* =========================
   PLACE ORDER
========================= */

document.getElementById("checkoutForm").addEventListener("submit", (event) => {

    event.preventDefault();

    if (cart.length === 0) {

        showToast("Your shopping bag is empty!");

        checkoutModal.classList.remove("active");

        return;

    }

    const customer = {

        name: document.getElementById("customerName").value,

        email: document.getElementById("customerEmail").value,

        phone: document.getElementById("customerPhone").value,

        address: document.getElementById("customerAddress").value

    };

    const orderTotal = cart.reduce((total, item) => {

        return total + (item.price * item.quantity);

    }, 0);

    console.log("Customer Details:", customer);

    console.log("Order Items:", cart);

    console.log("Order Total:", formatPrice(orderTotal));

    checkoutModal.classList.remove("active");

    cart = [];

    saveCart();

    document.getElementById("checkoutForm").reset();

    showToast("Thank you! Your order has been recorded in this demo.");

});


/* =========================
   TOAST NOTIFICATION
========================= */

let toastTimer;

function showToast(message) {

    toast.textContent = message;

    toast.classList.add("show");

    clearTimeout(toastTimer);

    toastTimer = setTimeout(() => {

        toast.classList.remove("show");

    }, 3000);

}


/* =========================
   MOBILE NAVIGATION
========================= */

const menuToggle = document.getElementById("menuToggle");

const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", () => {

    navLinks.classList.toggle("active");

});

document.querySelectorAll(".nav-links a").forEach(link => {

    link.addEventListener("click", () => {

        navLinks.classList.remove("active");

    });

});


/* =========================
   NEWSLETTER
========================= */

document.getElementById("newsletterForm").addEventListener("submit", (event) => {

    event.preventDefault();

    showToast("Thank you for subscribing!");

    event.target.reset();

});


/* =========================
   FOOTER YEAR
========================= */

document.getElementById("year").textContent = new Date().getFullYear();


/* =========================
   INITIALIZE WEBSITE
========================= */

displayProducts();

updateCart();

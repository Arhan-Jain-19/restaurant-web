
// Select menu elements
const filterButtons = document.querySelectorAll(".menu-filters button");
const menuCategories = document.querySelectorAll(".menu-category");
const searchInput = document.getElementById("menuSearch");
const noResults = document.getElementById("noResults");

let selectedCategory = "all";

// Filter menu items by category and search text
function filterMenu() {
    const searchText = searchInput.value.toLowerCase().trim();
    let totalVisibleItems = 0;

    menuCategories.forEach(category => {
        const matchesCategory =
            selectedCategory === "all" ||
            category.dataset.category === selectedCategory;

        const items = category.querySelectorAll(".menu-item");
        let visibleItems = 0;

        items.forEach(item => {
            const itemName = item.querySelector("h3")
                .textContent.toLowerCase();

            const matchesSearch = itemName.includes(searchText);

            const isVisible = matchesCategory && matchesSearch;

            item.hidden = !isVisible;

            if (isVisible) {
                visibleItems++;
                totalVisibleItems++;
            }
        });

        category.hidden = visibleItems === 0;
    });

    noResults.hidden = totalVisibleItems !== 0;
}

// Handle category button clicks
filterButtons.forEach(button => {
    button.addEventListener("click", () => {
        selectedCategory = button.dataset.filter;

        filterButtons.forEach(btn => {
            btn.classList.remove("active");
        });

        button.classList.add("active");

        filterMenu();
    });
});

// Handle search input
if (searchInput) {
    searchInput.addEventListener("input", filterMenu);
    filterMenu();
}

const urlParams = new URLSearchParams(
    window.location.search
);

const rawTableNumber = urlParams.get("table");

const tableNumber =
    rawTableNumber &&
    /^[1-9]\d?$/.test(rawTableNumber)
        ? Number(rawTableNumber)
        : null;
// Shopping cart system


const CART_STORAGE_KEY = tableNumber !== null
    ? `oakCafeCart_table_${tableNumber}`
    : "oakCafeCart_guest";

const cart = loadCart();

function loadCart() {
    try {
        const savedCart = localStorage.getItem(CART_STORAGE_KEY);

        if (!savedCart) {
            return [];
        }

        const parsedCart = JSON.parse(savedCart);

        return Array.isArray(parsedCart) ? parsedCart : [];

    } catch (error) {
        console.error("Unable to load cart:", error);
        return [];
    }
}

function saveCart() {
    try {
        localStorage.setItem(
            CART_STORAGE_KEY,
            JSON.stringify(cart)
        );
    } catch (error) {
        console.error("Unable to save cart:", error);
    }
}


const addButtons = document.querySelectorAll(".add-to-cart");
const cartItems = document.getElementById("cartItems");
const cartTotal = document.getElementById("cartTotal");
const clearCartButton = document.getElementById("clearCart");

// Add a product
function addToCart(id, name, price) {
    const existingItem = cart.find(item => item.id === id);

    if (existingItem) {
        existingItem.quantity++;
    } else {
        cart.push({
            id: id,
            name: name,
            price: price,
            quantity: 1
        });
    }

    renderCart();
}

// Increase or decrease quantity
function updateQuantity(id, change) {
    const item = cart.find(item => item.id === id);

    if (!item) {
        return;
    }

    item.quantity += change;

    if (item.quantity <= 0) {
        removeFromCart(id);
        return;
    }

    renderCart();
}

// Remove a product completely
function removeFromCart(id) {
    const index = cart.findIndex(item => item.id === id);

    if (index !== -1) {
        cart.splice(index, 1);
    }

    renderCart();
}

// Display the shopping cart
function renderCart() {
    saveCart();
    cartItems.innerHTML = "";

    let total = 0;

    if (cart.length === 0) {
        cartItems.textContent = "Your cart is empty.";
    }

    cart.forEach(item => {
        const itemTotal = item.price * item.quantity;
        total += itemTotal;

        const row = document.createElement("div");
        row.className = "cart-row";

        const details = document.createElement("div");
        details.className = "cart-details";

        const name = document.createElement("strong");
        name.textContent = item.name;

        const price = document.createElement("span");
        price.textContent = `₹${itemTotal}`;

        details.append(name, price);

        // Quantity controls
        const controls = document.createElement("div");
        controls.className = "quantity-controls";

        const decrease = document.createElement("button");
        decrease.type = "button";
        decrease.textContent = "−";
        decrease.setAttribute(
            "aria-label", `Decrease ${item.name} quantity`
        );
        decrease.addEventListener("click", () => {
            updateQuantity(item.id, -1);
        });

        const quantity = document.createElement("span");
        quantity.textContent = item.quantity;

        const increase = document.createElement("button");
        increase.type = "button";
        increase.textContent = "+";
        increase.setAttribute(
            "aria-label", `Increase ${item.name} quantity`
        );
        increase.addEventListener("click", () => {
            updateQuantity(item.id, 1);
        });

        controls.append(decrease, quantity, increase);

        // Remove button
        const remove = document.createElement("button");
        remove.type = "button";
        remove.className = "remove-item";
        remove.textContent = "Remove";
        remove.setAttribute(
            "aria-label", `Remove ${item.name}`
        );

        remove.addEventListener("click", () => {
            removeFromCart(item.id);
        });

        row.append(details, controls, remove);
        cartItems.appendChild(row);
    });

    cartTotal.textContent = `₹${total}`;
    clearCartButton.disabled = cart.length === 0;
    updateOrderButton();
}

// Handle Add button clicks
addButtons.forEach(button => {
    button.addEventListener("click", () => {
        addToCart(
            button.dataset.id,
            button.dataset.name,
            Number(button.dataset.price)
        );
    });
});

// Clear the entire cart
if (clearCartButton) {
    clearCartButton.addEventListener("click", () => {
        cart.length = 0;
        renderCart();
    });
}

// Initialise the cart on the menu page
if (cartItems && cartTotal && clearCartButton) {
    renderCart();
}

// Table identification system



const tableLabel = document.getElementById("tableLabel");

const tableDescription =
    document.getElementById("tableDescription");

function displayTableInfo() {
    if (!tableLabel || !tableDescription) {
        return;
    }

    if (tableNumber !== null) {
        tableLabel.textContent =
            `Dining at Table ${tableNumber}`;

        tableDescription.textContent =
            "Your table has been identified.";
    } else {
        tableLabel.textContent =
            "Browsing our menu";

        tableDescription.textContent =
            "Scan your table QR code to start ordering.";
    }
}

displayTableInfo();

// WhatsApp order submission system

function updateOrderButton() {
    const orderButton =
        document.getElementById("placeOrder");

    const orderStatus =
        document.getElementById("orderStatus");

    if (!orderButton || !orderStatus) {
        return;
    }

    orderButton.disabled =
        cart.length === 0 || tableNumber === null;

    if (tableNumber === null) {
        orderStatus.textContent =
            "Scan your table QR code to place an order.";
    } else if (cart.length === 0) {
        orderStatus.textContent =
            "Add items to your cart to place an order.";
    } else {
        orderStatus.textContent =
            `Ready to order from Table ${tableNumber}.`;
    }
}

// Generate the order message

function generateOrderMessage() {
    let message = "*NEW ORDER - THE OAK CAFE*\n\n";

    message += `Table: ${tableNumber}\n`;
message += `Order Reference: ${currentOrderReference}\n\n`;
    message += "*Order Details:*\n";

    let total = 0;

    cart.forEach(item => {
        const itemTotal = item.price * item.quantity;

        message +=
            `${item.quantity} x ${item.name} - ₹${itemTotal}\n`;

        total += itemTotal;
    });

    message += `\n*Subtotal: ₹${total}*\n`;

    const notes =
        document.getElementById("orderNotes").value.trim();

    message +=
        `\nSpecial instructions: ${notes || "None"}\n`;

    message += "\nPlease confirm my order.";

    return message;
}

// Open WhatsApp with the order

function placeWhatsAppOrder() {
    if (cart.length === 0 || tableNumber === null) {
        return;
    }

    const restaurantPhone = "918269171807";

    if (!/^[1-9]\d{7,14}$/.test(restaurantPhone)) {
        alert("Restaurant WhatsApp number is not configured.");
        return;
    }

    const message = generateOrderMessage();

    const whatsappURL =
        `https://wa.me/${restaurantPhone}?text=${encodeURIComponent(message)}`;

    window.open(
        whatsappURL,
        "_blank",
        "noopener,noreferrer"
    );
}

// Handle order button clicks

const placeOrderButton =
    document.getElementById("placeOrder");

if (placeOrderButton) {
    placeOrderButton.addEventListener(
        "click",
        openCheckout
    );
}

updateOrderButton();

// Order review and checkout system

let currentOrderReference = "";
let lastOrderSignature = "";

const checkoutDialog =
    document.getElementById("checkoutDialog");

// Generate an order reference

function generateOrderReference() {
    const uniquePart = crypto.randomUUID();

    return `OAK-${tableNumber}-${uniquePart}`;
}

// Open the order review dialog

function openCheckout() {
    if (
        cart.length === 0 ||
        tableNumber === null ||
        !checkoutDialog
    ) {
        return;
    }

    const notes =
        document.getElementById("orderNotes").value.trim();

    const orderSignature = JSON.stringify({
        table: tableNumber,
        items: cart,
        notes: notes
    });

    // Reuse the reference when the order is unchanged

    if (orderSignature !== lastOrderSignature) {
        currentOrderReference = generateOrderReference();
        lastOrderSignature = orderSignature;
    }

    document.getElementById("checkoutTable").textContent =
        `Dining at Table ${tableNumber}`;

    document.getElementById("checkoutReference").textContent =
        `Reference: ${currentOrderReference}`;

    const checkoutItems =
        document.getElementById("checkoutItems");

    checkoutItems.innerHTML = "";

    let total = 0;

    cart.forEach(item => {
        const itemTotal = item.price * item.quantity;

        total += itemTotal;

        const row = document.createElement("div");
        row.className = "checkout-item";

        const name = document.createElement("span");

        name.textContent =
            `${item.quantity} × ${item.name}`;

        const price = document.createElement("strong");

        price.textContent = `₹${itemTotal}`;

        row.append(name, price);

        checkoutItems.appendChild(row);
    });

    document.getElementById("checkoutTotal").textContent =
        `₹${total}`;

    document.getElementById("checkoutNotes").textContent =
        notes || "None";

    checkoutDialog.showModal();
}

// Close the checkout dialog

function closeCheckout() {
    if (checkoutDialog) {
        checkoutDialog.close();
    }
}

// Checkout button event listeners

if (checkoutDialog) {
    document.getElementById("closeCheckout")
        .addEventListener("click", closeCheckout);

    document.getElementById("editOrder")
        .addEventListener("click", closeCheckout);

    document.getElementById("confirmOrder")
        .addEventListener("click", () => {
            placeWhatsAppOrder();
            closeCheckout();
        });
}

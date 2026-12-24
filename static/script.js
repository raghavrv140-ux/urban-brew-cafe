
// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener("click", function(event) {
        const target = document.querySelector(this.getAttribute("href"));

        if (target) {
            event.preventDefault();
            target.scrollIntoView({ behavior: "smooth" });
        }
    });
});

// Create back-to-top button
const topButton = document.createElement("button");
topButton.textContent = "↑";
topButton.setAttribute("aria-label", "Back to top");

Object.assign(topButton.style, {
    position: "fixed",
    bottom: "105px",
    right: "20px",
    background: "#4B2E24",
    color: "white",
    border: "none",
    borderRadius: "50%",
    width: "45px",
    height: "45px",
    fontSize: "24px",
    cursor: "pointer",
    display: "none",
    zIndex: "1000"
});

document.body.appendChild(topButton);

window.addEventListener("scroll", () => {
    topButton.style.display = window.scrollY > 300 ? "block" : "none";
});

topButton.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
});
// LIGHT AND DARK MODE TOGGLE

const themeToggle = document.getElementById("theme-toggle");

// Load saved theme
if (localStorage.getItem("theme") === "dark") {
    document.body.classList.add("dark-mode");
    themeToggle.checked = true;
}

// Switch between light and dark mode
themeToggle.addEventListener("change", () => {

    if (themeToggle.checked) {
        document.body.classList.add("dark-mode");
        localStorage.setItem("theme", "dark");
    } else {
        document.body.classList.remove("dark-mode");
        localStorage.setItem("theme", "light");
    }

});
// URBAN BREW - LIVE MENU SEARCH

document.addEventListener("DOMContentLoaded", function () {

    const searchInput = document.getElementById("menuSearch");
    const menuCards = document.querySelectorAll(".menu-card");
    const menuContainer = document.querySelector(".menu-container");

    if (!searchInput || !menuContainer) return;

    const noResults = document.createElement("p");
    noResults.className = "no-results";
    noResults.textContent = "No matching menu items found. Try another search!";
    noResults.hidden = true;
    menuContainer.appendChild(noResults);

    searchInput.addEventListener("input", function () {

        const searchText = this.value.toLowerCase().trim();
        let visibleCount = 0;

        menuCards.forEach(function (card) {

            const itemName = card.querySelector("h3").textContent.toLowerCase();
            const itemDescription = card.querySelector("p").textContent.toLowerCase();

            const matches =
                itemName.includes(searchText) ||
                itemDescription.includes(searchText);

            card.style.display = matches ? "" : "none";

            if (matches) {
                visibleCount++;
            }
        });

        noResults.hidden = visibleCount !== 0;
    });

});
// URBAN BREW - SHOPPING CART

let cart = [];

const cartButton = document.getElementById("cartButton");
const cartCount = document.getElementById("cartCount");

function updateCartCount() {
    const totalItems = cart.reduce((total, item) => total + item.quantity, 0);
    cartCount.textContent = totalItems;
}

document.querySelectorAll(".add-to-cart").forEach(button => {

    button.addEventListener("click", function () {

        const name = this.dataset.name;
        const price = Number(this.dataset.price);

        const existingItem = cart.find(item => item.name === name);

        if (existingItem) {
            existingItem.quantity++;
        } else {
            cart.push({
                name: name,
                price: price,
                quantity: 1
            });
        }

        updateCartCount();
        renderCart();

        this.textContent = "Added ✓";

        setTimeout(() => {
            this.textContent = "Add to Cart";
        }, 1000);

    });

});
// OPEN AND CLOSE SHOPPING CART

const cartPanel = document.getElementById("cartPanel");
const closeCart = document.getElementById("closeCart");

cartButton.addEventListener("click", function () {
    cartPanel.classList.toggle("active");
});

closeCart.addEventListener("click", function () {
    cartPanel.classList.remove("active");
});
function renderCart() {
    const cartItems = document.getElementById("cartItems");
    const cartTotal = document.getElementById("cartTotal");

    cartItems.innerHTML = "";

    if (cart.length === 0) {
        cartItems.innerHTML = '<p class="empty-cart">Your cart is empty.</p>';
        cartTotal.textContent = "0";
        return;
    }

    let total = 0;

    cart.forEach((item, index) => {
        total += item.price * item.quantity;

        cartItems.innerHTML += `
            <div class="cart-item">
                <p>${item.name}</p>
                <button onclick="changeQuantity(${index}, -1)">−</button>
                <span>${item.quantity}</span>
                <button onclick="changeQuantity(${index}, 1)">+</button>
                <span>₹${item.price * item.quantity}</span>
            </div>
        `;
    });

    cartTotal.textContent = total;
}

   function changeQuantity(index, amount) {
    cart[index].quantity += amount;

    if (cart[index].quantity <= 0) {
        cart.splice(index, 1);
    }

    updateCartCount();
    renderCart();
}
// CHECKOUT BUTTON

const checkoutButton = document.getElementById("checkoutButton");

checkoutButton.addEventListener("click", function () {
    if (cart.length === 0) {
        alert("Your cart is empty!");
        return;
    }

    alert("Checkout clicked! Order system coming soon.");
});
// Christmas Snow Animation
function createSnowflake() {
    const snowflake = document.createElement("div");

    snowflake.classList.add("snowflake");
    snowflake.textContent = "❄";

    snowflake.style.left = Math.random() * 100 + "vw";
    snowflake.style.fontSize = Math.random() * 15 + 10 + "px";
    snowflake.style.animationDuration = Math.random() * 5 + 5 + "s";
    snowflake.style.opacity = Math.random() * 0.6 + 0.4;

    document.body.appendChild(snowflake);

    setTimeout(() => {
        snowflake.remove();
    }, 10000);
}

setInterval(createSnowflake, 400);
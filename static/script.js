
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
    bottom: "20px",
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

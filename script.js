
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

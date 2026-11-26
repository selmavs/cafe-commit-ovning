const vegOnly = document.querySelector("#veg-only");
const searchInput = document.querySelector("#search");
const maxPrice = document.querySelector("#max-price");
const maxPriceValue = document.querySelector("#max-price-value");
const resultCount = document.querySelector("#result-count");
const sortSelect = document.querySelector("#sort");
const resetFiltersBtn = document.querySelector("#reset-filters");

// Här ska filtreringen och sorteringen in.
// getVisibleItems() bestämmer VILKA rätter som visas – och i vilken ORDNING.
function getVisibleItems() {
  // En kopia av menyn, så att originalet aldrig ändras
  let items = [...menu];

  const category = categoryFilter.value;

  if (category !== "alla") {
    items = items.filter((item) => item.category === category);
  }

  if (vegOnly.checked) {
    items = items.filter((item) => item.vegetarian === true);
  }

  const searchText = searchInput.value.trim().toLowerCase();

  if (searchText !== "") {
    items = items.filter((item) => item.name.toLowerCase().includes(searchText));
  }

  const priceLimit = Number(maxPrice.value);
  items = items.filter((item) => item.price <= priceLimit);

  if (sortSelect.value === "price-asc") {
    items.sort((a, b) => a.price - b.price);
  } else if (sortSelect.value === "price-desc") {
    items.sort((a, b) => b.price - a.price);
  } else if (sortSelect.value === "name-asc") {
    items.sort((a, b) => a.name.localeCompare(b.name, "sv"));
  } else if (sortSelect.value === "rating-desc") {
    items.sort((a, b) => b.rating - a.rating);
  }

  return items;
}

// Anropa updateMenu() varje gång ett filter ändras
function updateMenu() {
  const items = getVisibleItems();
  renderMenu(items);
  maxPriceValue.textContent = maxPrice.value;
  resultCount.textContent = `Visar ${items.length} av 18 rätter`;
}

categoryFilter.addEventListener("change", updateMenu);
vegOnly.addEventListener("change", updateMenu);
searchInput.addEventListener("input", updateMenu);
maxPrice.addEventListener("input", updateMenu);
sortSelect.addEventListener("change", updateMenu);

resetFiltersBtn.addEventListener("click", () => {
  searchInput.value = "";
  categoryFilter.value = "alla";
  sortSelect.value = "standard";
  maxPrice.value = 80;
  maxPriceValue.textContent = 80;
  vegOnly.checked = false;

  updateMenu();
});
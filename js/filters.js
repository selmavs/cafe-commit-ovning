const vegOnly = document.querySelector("#veg-only");
const searchInput = document.querySelector("#search");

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

  return items;
}

// Anropa updateMenu() varje gång ett filter ändras
function updateMenu() {
  const items = getVisibleItems();
  renderMenu(items);
}

categoryFilter.addEventListener("change", updateMenu);
vegOnly.addEventListener("change", updateMenu);
searchInput.addEventListener("input", updateMenu);
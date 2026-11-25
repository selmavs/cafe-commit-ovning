const addForm = document.querySelector("#add-form");
const nameInput = document.querySelector("#new-name");
const categoryInput = document.querySelector("#new-category");
const priceInput = document.querySelector("#new-price");
const vegetarianInput = document.querySelector("#new-vegetarian");
const formError = document.querySelector("#form-error");

addForm.addEventListener("submit", (e) => {
  e.preventDefault();

  const name = nameInput.value.trim();

  if (name === "") {
    formError.textContent = "Ange ett namn.";
    return;
  }

  const price = Number(priceInput.value);

  if (isNaN(price) || price <= 0) {
    formError.textContent = "Ange ett giltigt pris.";
    return;
  }

  formError.textContent = "";

  const newItem = {
    id: menu.length + 1,
    name: name,
    category: categoryInput.value,
    price: price,
    vegetarian: vegetarianInput.checked,
    rating: 0,
    allergens: [],
  };

  menu.push(newItem);
  updateMenu();
  addForm.reset();
});

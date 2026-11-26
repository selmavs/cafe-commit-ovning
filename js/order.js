const orderList = document.querySelector("#order-list");
const orderTotal = document.querySelector("#order-total");
const orderCount = document.querySelector("#order-count");
const placeOrderButton = document.querySelector("#place-order");
const orderMessage = document.querySelector("#order-message");
const clearOrder = document.querySelector("#clear-order");

// Allt som ligger i beställningen just nu
let order = [];

function addToOrder(item) {
  const existing = order.find((row) => row.item.name === item.name);

  if (existing) {
    existing.quantity++;
  } else {
    order.push({ item: item, quantity: 1 });
  }

  renderOrder();
}

function removeFromOrder(index) {
  order.splice(index, 1);
  renderOrder();
}

function getOrderTotal() {
  return order.reduce((sum, row) => sum + row.item.price * row.quantity, 0);
}

function getItemCount() {
  return order.reduce((sum, row) => sum + row.quantity, 0);
}

// Ritar upp beställningen och räknar ut totalen
function renderOrder() {
  orderList.innerHTML = "";

  if (order.length === 0) {
    orderMessage.textContent = "Din beställning är tom – lägg till något gott från menyn!";
  } else {
    orderMessage.textContent = "";
  }

  orderCount.textContent = getItemCount();

  order.forEach((row, index) => {
    const li = document.createElement("li");
    li.classList.add("order-row");

    const text = document.createElement("span");
    text.textContent = `${row.quantity} x ${row.item.name} - ${row.item.price * row.quantity} kr`;

    const removeButton = document.createElement("button");
    removeButton.textContent = "Ta bort";
    removeButton.addEventListener("click", () => {
      removeFromOrder(index);
    });

    li.append(text, removeButton);
    orderList.append(li);
  });

  orderTotal.textContent = "Totalt: " + getOrderTotal() + " kr";
}

placeOrderButton.addEventListener("click", () => {
  if (order.length === 0) {
    orderMessage.textContent = "Din beställning är tom – lägg till något gott från menyn!";
    return;
  }

  const serving = document.querySelector('input[name="serving"]:checked').value;
  const total = getOrderTotal();

  order.length = 0;
  renderOrder();

  orderMessage.textContent = `Tack! Din beställning (${serving}) på ${total} kr är mottagen.`;
});

clearOrder.addEventListener("click", () => {
  order.length = 0;
  renderOrder();
});

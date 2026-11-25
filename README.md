# Café Commit

Övning i kursen JavaScript 1.

Café Commit är ett kafé med en meny, en beställning och ett formulär för att lägga till nya rätter. Allt är byggt med HTML, CSS och JavaScript – inga ramverk.

Appen fungerar redan – men den är inte färdig. Det finns buggar, saknade funktioner, och filter och sortering som inte gör något än.

---

## Filerna

```
cafe-commit/
├─ index.html        All HTML – menyn, filtren, beställningen och formuläret
├─ css/
│  └─ style.css
└─ js/
   ├─ data.js        Arrayen menu – alla rätter
   ├─ menu.js        Ritar upp menyn: createMenuCard(), renderMenu(), populateCategories()
   ├─ order.js       Beställningen: order, addToOrder(), removeFromOrder(), renderOrder()
   ├─ filters.js     Filtrering och sortering: getVisibleItems(), updateMenu()
   ├─ form.js        Formuläret "Lägg till på menyn"
   └─ main.js        Startar appen
```

Script-filerna laddas i den ordningen längst ner i `index.html`. Alla funktioner och variabler går att använda från de filer som laddas efter.

---

## En rätt i menyn

```js
{
  id: 1,
  name: "Null-latte",
  category: "Kaffe",
  price: 42,
  vegetarian: true,
  rating: 4.6,
  allergens: ["laktos"]
}
```

---

## Så hänger filtren ihop

Allt som ska påverka vilka rätter som visas – och i vilken ordning – skrivs i **`getVisibleItems()`** i `js/filters.js`:

```js
function getVisibleItems() {
  let items = [...menu]; // en kopia av menyn

  // 1. filtrera  (items = items.filter(...))
  // 2. sortera   (items.sort(...))

  return items;
}
```

När användaren ändrar ett filter anropar ni **`updateMenu()`**, som ritar om menyn med resultatet från `getVisibleItems()`.

---

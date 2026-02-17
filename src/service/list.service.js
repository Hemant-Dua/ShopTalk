import * as store from "../store/shopping.store.js";

//Add item by name
export function addItem(item, quantity = 1) {
  if (!item) return;

  const qty = Number(quantity);

  if (Number.isNaN(qty) || qty <= 0) {
    return;
  }

  const list = store.getAll();
  const existing = list.find(
    i => i.item.toLowerCase() === item.toLowerCase()
  );

  if (existing) {
    existing.quantity += qty;
  } else {
    store.add({
      item: item.toLowerCase(),
      quantity: qty,
      addedAt: new Date().toISOString()
    });
  }
}

//Remove item by name
export function removeItem(item, quantity = 1) {
  if (!item) return;

  const qty = Number(quantity);
  if (Number.isNaN(qty) || qty <= 0) return;

  const list = store.getAll();
  const existing = list.find(
    i => i.item.toLowerCase() === item.toLowerCase()
  );

  if (!existing) return;

  existing.quantity -= qty;

  if (existing.quantity <= 0) {
    store.removeByName(existing.item);
  }
}

// Get current list
export function getList() {
  return store.getAll();
}

// Clear list
export function clearList() {
  store.clear();
}

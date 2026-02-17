const shoppingList = [];

export function getAll() {
  return shoppingList;
}

export function add(item) {
  shoppingList.push(item);
}

export function removeByName(name) {
  const index = shoppingList.findIndex(
    i => i.item === name
  );
  if (index !== -1) shoppingList.splice(index, 1);
}

export function clear() {
  shoppingList.length = 0;
}
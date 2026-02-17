import nlp from "compromise";

export function parseCommand(text) {
  let doc = nlp(text.toLowerCase());

  // Master Intents
  if (doc.has("delete all") || doc.has("remove all") || doc.has("clear")) {
    return {
      intent: "clear",
      item: null,
      quantity: null
    };
  }

  if (doc.has("show") || doc.has("list") || doc.has("display")) {
    return {
      intent: "view",
      item: null,
      quantity: null
    };
  }

  // Standard INtents
  let intent = "unknown";
  if (doc.has("add")) intent = "add";
  else if (doc.has("remove") || doc.has("delete")) intent = "remove";

  // Quantity
  let quantity = 1;
  const nums = doc.numbers().toNumber().out("array");

  if (nums.length > 0) {
    quantity = Number(nums[0]);
    doc.numbers().delete();
  }

  // Item
  let item = null;
  const nouns = doc.nouns().out("array");

  if (nouns.length > 0) {
    item = nouns[nouns.length - 1];
  }

  return { intent, item, quantity };
}

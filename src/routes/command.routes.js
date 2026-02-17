import express from "express";
import { parseCommand } from "../service/nlp.service.js";
import { addItem, removeItem, getList, clearList } from "../service/list.service.js";
import { resolveProduct } from "../data/productLookup.js";
import { getSuggestions } from "../service/suggestion.service.js";

const router = express.Router();

router.post("/command", (req, res) => {
  const text = req.body?.text;

  if (!text || !text.trim()) {
    return res.status(400).json({ error: "Empty command" });
  }

  const parsed = parseCommand(text);

  if (parsed.intent === "unknown") {
    return res.status(400).json({ error: "Command not understood" });
  }

  switch (parsed.intent) {
    case "add": {
      if (!parsed.item) {
        return res.status(400).json({ error: "Item not detected" });
      }

      const product = resolveProduct(parsed.item);
      if (!product) {
        const suggestions = getSuggestions(parsed.item);
        return res.status(400).json({
          error: "Item not specific enough",
          suggestions
        });
      }
      
      addItem(product, parsed.quantity);
      break;
    }

    case "remove": {
      if (!parsed.item) {
        return res.status(400).json({ error: "Item not detected" });
      }

      const product = resolveProduct(parsed.item);
      if (!product) {
        return res.status(400).json({ error: "Item not recognized" });
      }

      removeItem(product, parsed.quantity || 1);
      break;
    }

    case "view":
      break;

    case "clear":
      clearList();
      break;
  }

  res.json({
    list: getList()
  });
});

export default router;

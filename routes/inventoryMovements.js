const express = require("express");
const router = express.Router();

const InventoryService = require("../services/inventoryService");
const service = new InventoryService();

router.get("/", (req, res) => {
  res.json(service.getAll());
});

router.get("/product/:productId", (req, res) => {
  res.json(service.getByProduct(req.params.productId));
});

router.get("/:id", (req, res) => {
  const movement = service.getById(req.params.id);

  if (!movement) {
    return res.status(404).json({ message: "Movement Not Found" });
  }

  res.json(movement);
});

router.post("/", (req, res) => {
  try {
    const movement = service.create(req.body);
    res.status(201).json(movement);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

router.patch("/:id", (req, res) => {
  try {
    const movement = service.update(req.params.id, req.body);
    res.json(movement);
  } catch (error) {
    res.status(404).json({ message: error.message });
  }
});

router.delete("/:id", (req, res) => {
  try {
    const result = service.delete(req.params.id);
    res.json(result);
  } catch (error) {
    res.status(404).json({ message: error.message });
  }
});

module.exports = router;

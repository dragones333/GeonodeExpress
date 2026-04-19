const express = require("express");
const router = express.Router();

const SuppliersService = require("../services/suppliersService");
const service = new SuppliersService();

router.get("/", (req, res) => {
  res.json(service.getAll());
});

router.get("/:id", (req, res) => {
  const supplier = service.getById(req.params.id);

  if (!supplier) {
    return res.status(404).json({ message: "Supplier Not Found" });
  }

  res.json(supplier);
});

router.post("/", (req, res) => {
  const supplier = service.create(req.body);
  res.status(201).json(supplier);
});

router.patch("/:id", (req, res) => {
  try {
    const supplier = service.update(req.params.id, req.body);
    res.json(supplier);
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

const express = require("express");
const router = express.Router();

const BrandsService = require("../services/brandsService");
const service = new BrandsService();

router.get("/", (req, res) => {
  res.json(service.getAll());
});

router.get("/:id", (req, res) => {
  const brand = service.getById(req.params.id);

  if (!brand) {
    return res.status(404).json({ message: "Brand Not Found" });
  }

  res.json(brand);
});

router.post("/", (req, res) => {
  const brand = service.create(req.body);
  res.status(201).json(brand);
});

router.patch("/:id", (req, res) => {
  try {
    const brand = service.update(req.params.id, req.body);
    res.json(brand);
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

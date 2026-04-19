const express = require("express");
const router = express.Router();

const ProductsService = require("../services/productsService");
const service = new ProductsService();

router.get("/", (req, res) => {
  res.json(service.getAll());
});

router.get("/category/:categoryId", (req, res) => {
  res.json(service.getByCategory(req.params.categoryId));
});

router.get("/brand/:brandId", (req, res) => {
  res.json(service.getByBrand(req.params.brandId));
});

router.get("/:id", (req, res) => {
  const product = service.getById(req.params.id);

  if (!product) {
    return res.status(404).json({ message: "Product Not Found" });
  }

  res.json(product);
});

router.post("/", (req, res) => {
  const product = service.create(req.body);
  res.status(201).json(product);
});

router.patch("/:id", (req, res) => {
  try {
    const product = service.update(req.params.id, req.body);
    res.json(product);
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

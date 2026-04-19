const express = require("express");
const router = express.Router();

const CategoriesService = require("../services/categoriesService");
const service = new CategoriesService();

router.get("/", (req, res) => {
  res.json(service.getAll());
});

router.get("/:id", (req, res) => {
  const category = service.getById(req.params.id);

  if (!category) {
    return res.status(404).json({ message: "Category Not Found" });
  }

  res.json(category);
});

router.post("/", (req, res) => {
  const category = service.create(req.body);
  res.status(201).json(category);
});

router.patch("/:id", (req, res) => {
  try {
    const category = service.update(req.params.id, req.body);
    res.json(category);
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

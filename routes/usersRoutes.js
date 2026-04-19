const express = require("express");
const router = express.Router();

const UsersService = require("../services/usersService");
const service = new UsersService();

router.get("/", (req, res) => {
  res.json(service.getAll());
});

router.get("/:id", (req, res) => {
  const user = service.getById(req.params.id);

  if (!user) {
    return res.status(404).json({ message: "User Not Found" });
  }

  res.json(user);
});

router.post("/", (req, res) => {
  const user = service.create(req.body);
  res.status(201).json(user);
});

router.patch("/:id", (req, res) => {
  try {
    const user = service.update(req.params.id, req.body);
    res.json(user);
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

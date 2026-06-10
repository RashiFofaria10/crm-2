const express = require("express");
const Client = require("../models/Client");

const router = express.Router();

router.get("/", async (req, res) => {
  const clients = await Client.find();
  res.json(clients);
});

router.post("/", async (req, res) => {
  const client = await Client.create(req.body);
  res.json(client);
});

router.put("/:id", async (req, res) => {
  const client = await Client.findByIdAndUpdate(
    req.params.id,
    req.body,
    { new: true }
  );

  res.json(client);
});

router.delete("/:id", async (req, res) => {
  await Client.findByIdAndDelete(req.params.id);

  res.json({
    message: "Client deleted",
  });
});

module.exports = router;
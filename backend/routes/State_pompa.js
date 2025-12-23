const express = require("express");
const router = express.Router();
const { State_pompa } = require("../models");

router.get("/", async (req, res) => {
    const stateData = await State_pompa.findAll();
    res.json(stateData);
});

router.post("/", async(req, res) => {
    const { state, changedBy } = req.body;
    await State_pompa.create({ state, changedBy });
    res.send("State data added");
});

router.get("/latest", async (req, res) => {
  try {
    const stateData = await State_pompa.findAll();

    const latestData = stateData.slice(-1);

    res.json(latestData);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

router.get("/desc", async (req, res) => {
  try {
    const sensorData = await State_pompa.findAll({
      order: [["id_pompa", "DESC"]],
    });

    res.json(sensorData);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;
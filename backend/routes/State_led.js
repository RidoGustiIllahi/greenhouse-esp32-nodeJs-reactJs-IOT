const express = require("express");
const router = express.Router();
const { State_led } = require("../models");

router.get("/", async (req, res) => {
    const stateData = await State_led.findAll();
    res.json(stateData);
});

router.post("/", async(req, res) => {
    const { state, changedBy } = req.body;
    await State_led.create({ state, changedBy });
    res.send("State data added");
});

router.get("/latest", async (req, res) => {
  try {
    const stateData = await State_led.findAll();

    const latestData = stateData.slice(-1);

    res.json(latestData);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

router.get("/desc", async (req, res) => {
  try {
    const sensorData = await State_led.findAll({
      order: [["id_led", "DESC"]],
    });

    res.json(sensorData);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;
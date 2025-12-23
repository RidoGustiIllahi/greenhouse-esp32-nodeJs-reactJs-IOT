const express = require("express");
const router = express.Router();
const { Threshold_temperature } = require("../models");

router.get("/", async (req, res) => {
    const thresholdTemperature = await Threshold_temperature.findAll();
    res.json(thresholdTemperature);
});

router.post("/", async(req, res) => {
    const { value, changedBy } = req.body;
    await Threshold_temperature.create({ value, changedBy });
    res.send("Threshold temperature added");
});

router.get("/latest", async (req, res) => {
  try {
    const stateData = await Threshold_temperature.findAll();

    const latestData = stateData.slice(-1);

    res.json(latestData);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

router.get("/desc", async (req, res) => {
  try {
    const sensorData = await Threshold_temperature.findAll({
      order: [["id_temperature", "DESC"]],
    });

    res.json(sensorData);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;
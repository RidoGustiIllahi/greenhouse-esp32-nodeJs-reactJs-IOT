const express = require("express");
const router = express.Router();
const { Threshold_moisture } = require("../models");

router.get("/", async (req, res) => {
    const thresholdMoisture = await Threshold_moisture.findAll();
    res.json(thresholdMoisture);
});

router.post("/", async(req, res) => {
    const { value, changedBy } = req.body;
    await Threshold_moisture.create({ value, changedBy });
    res.send("Threshold moisture added");
});

router.get("/latest", async (req, res) => {
  try {
    const stateData = await Threshold_moisture.findAll();

    const latestData = stateData.slice(-1);

    res.json(latestData);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

router.get("/desc", async (req, res) => {
  try {
    const sensorData = await Threshold_moisture.findAll({
      order: [["id_moisture", "DESC"]],
    });

    res.json(sensorData);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});
module.exports = router;
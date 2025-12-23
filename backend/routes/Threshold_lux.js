const express = require("express");
const router = express.Router();
const { Threshold_lux } = require("../models");

router.get("/", async (req, res) => {
    const thresholdLux = await Threshold_lux.findAll();
    res.json(thresholdLux);
});

router.post("/", async(req, res) => {
    const { value, changedBy } = req.body;
    await Threshold_lux.create({ value, changedBy });
    res.send("Threshold lux added");
});

router.get("/latest", async (req, res) => {
  try {
    const stateData = await Threshold_lux.findAll();

    const latestData = stateData.slice(-1);

    res.json(latestData);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

router.get("/desc", async (req, res) => {
  try {
    const sensorData = await Threshold_lux.findAll({
      order: [["id_lux", "DESC"]],
    });

    res.json(sensorData);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});
module.exports = router;
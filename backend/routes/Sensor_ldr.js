const express = require("express");
const router = express.Router();
const axios = require("axios");
const { Sensor_ldr } = require("../models");

router.get("/", async (req, res) => {
  const sensorData = await Sensor_ldr.findAll();
  res.json(sensorData);
});

router.get("/latest", async (req, res) => {
  try {
    const sensorData = await Sensor_ldr.findAll();
    const latestData = sensorData.slice(-10);
    res.json(latestData);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

router.get("/now", async (req, res) => {
  try {
    const sensorData = await Sensor_ldr.findAll();
    const nowdata = sensorData.slice(-1);
    res.json(nowdata);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

router.post("/", async (req, res) => {
  try {
    const { lux } = req.body;

    const systemRes = await axios.get(
      "http://localhost:3001/system-type/latest"
    );

    if (!systemRes.data.length) {
      return res.status(400).json({
        message: "System mode not found",
      });
    }

    const systemMode = systemRes.data[0].state;
    
    await Sensor_ldr.create({ lux });

    if (systemMode === "manual") {
      return res.json({
        message: "LDR data added (manual mode)",
        lux,
        systemMode,
      });
    }
    
    const thresholdRes = await axios.get(
      "http://localhost:3001/threshold-lux/latest"
    );

    if (!thresholdRes.data.length) {
      return res.status(400).json({
        message: "Threshold LDR not found",
      });
    }

    const thresholdValue = thresholdRes.data[0].value;
    
    const newState =
      lux > thresholdValue ? "on" : "off";

    const ledRes = await axios.get(
      "http://localhost:3001/state-led/latest"
    );

    const lastState = ledRes.data.length
      ? ledRes.data[0].state
      : null;

    if (newState !== lastState) {
      await axios.post("http://localhost:3001/state-led", {
        state: newState,
        changedBy: Number(1),
      });

      return res.json({
        message: "LDR data added & LED state updated (auto mode)",
        systemMode,
        lux,
        threshold: thresholdValue,
        previousState: lastState,
        newState,
      });
    }

    res.json({
      message: "LDR data added (auto mode, LED unchanged)",
      systemMode,
      lux,
      threshold: thresholdValue,
      state: newState,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      message: "Internal Server Error",
      error: error.message,
    });
  }
});

router.get("/desc", async (req, res) => {
  try {
    const sensorData = await Sensor_ldr.findAll({
      order: [["id_ldr", "DESC"]],
    });

    res.json(sensorData);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;

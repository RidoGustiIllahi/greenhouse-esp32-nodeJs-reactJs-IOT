const express = require("express");
const router = express.Router();
const axios = require("axios");
const { Sensor_dht } = require("../models");

router.get("/", async (req, res) => {
    const sensorData = await Sensor_dht.findAll();
    res.json(sensorData);
});

router.get("/latest", async (req, res) => {
  try {
    const sensorData = await Sensor_dht.findAll();

    const latestData = sensorData.slice(-10);

    res.json(latestData);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

router.get("/now", async (req, res) => {
  try {
    const sensorData = await Sensor_dht.findAll();

    const nowData = sensorData.slice(-1);

    res.json(nowData);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

router.post("/", async (req, res) => {
  try {
    const { temperature, humidity } = req.body;

    const systemRes = await axios.get(
      "http://localhost:3001/system-type/latest"
    );

    if (!systemRes.data.length) {
      return res.status(400).json({
        message: "System mode not found",
      });
    }

    const systemMode = systemRes.data[0].state; 
    
    await Sensor_dht.create({ temperature, humidity });

    if (systemMode === "manual") {
      return res.json({
        message: "Sensor data added (manual mode)",
        temperature,
        humidity,
        systemMode,
      });
    }

    const thresholdRes = await axios.get(
      "http://localhost:3001/threshold-temperature/latest"
    );

    if (!thresholdRes.data.length) {
      return res.status(400).json({
        message: "Threshold temperature not found",
      });
    }

    const thresholdValue = thresholdRes.data[0].value;

    const newState =
      temperature >= thresholdValue ? "on" : "off";

    const servoRes = await axios.get(
      "http://localhost:3001/state-servo/latest"
    );

    const lastState = servoRes.data.length
      ? servoRes.data[0].state
      : null;

    if (newState !== lastState) {
      await axios.post("http://localhost:3001/state-servo", {
        state: newState,
        changedBy: Number(1),
      });

      return res.json({
        message: "Sensor data added & servo state updated (auto mode)",
        systemMode,
        temperature,
        threshold: thresholdValue,
        previousState: lastState,
        newState,
      });
    }

    
    res.json({
      message: "Sensor data added (auto mode, servo unchanged)",
      systemMode,
      temperature,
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
    const sensorData = await Sensor_dht.findAll({
      order: [["id_dht", "DESC"]],
    });

    res.json(sensorData);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});


module.exports = router;
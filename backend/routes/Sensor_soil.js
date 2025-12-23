const express = require("express");
const router = express.Router();
const axios = require("axios");
const { Sensor_soil } = require("../models");

router.get("/", async (req, res) => {
  const sensorData = await Sensor_soil.findAll();
  res.json(sensorData);
});

router.get("/latest", async (req, res) => {
  try {
    const sensorData = await Sensor_soil.findAll();
    const latestData = sensorData.slice(-10);
    res.json(latestData);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

router.get("/now", async (req, res) => {
  try {
    const sensorData = await Sensor_soil.findAll();
    const nowdata = sensorData.slice(-1);
    res.json(nowdata);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

router.post("/", async (req, res) => {
  try {
    const { moisture } = req.body;
    
    const systemRes = await axios.get(
      "http://localhost:3001/system-type/latest"
    );

    if (!systemRes.data.length) {
      return res.status(400).json({
        message: "System mode not found",
      });
    }

    const systemMode = systemRes.data[0].state; 
    
    await Sensor_soil.create({ moisture });
    
    if (systemMode === "manual") {
      return res.json({
        message: "Soil data added (manual mode)",
        moisture,
        systemMode,
      });
    }
    
    const thresholdRes = await axios.get(
      "http://localhost:3001/threshold-moisture/latest"
    );

    if (!thresholdRes.data.length) {
      return res.status(400).json({
        message: "Threshold moisture not found",
      });
    }

    const thresholdValue = thresholdRes.data[0].value;
    
    const newState =
      moisture < thresholdValue ? "on" : "off";
      
    const pompaRes = await axios.get(
      "http://localhost:3001/state-pompa/latest"
    );

    const lastState = pompaRes.data.length
      ? pompaRes.data[0].state
      : null;
      
    if (newState !== lastState) {
      await axios.post("http://localhost:3001/state-pompa", {
        state: newState,
        changedBy: Number(1),
      });

      return res.json({
        message: "Soil data added & pompa state updated (auto mode)",
        systemMode,
        moisture,
        threshold: thresholdValue,
        previousState: lastState,
        newState,
      });
    }
    
    res.json({
      message: "Soil data added (auto mode, pompa unchanged)",
      systemMode,
      moisture,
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
    const sensorData = await Sensor_soil.findAll({
      order: [["id_soil", "DESC"]],
    });

    res.json(sensorData);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;

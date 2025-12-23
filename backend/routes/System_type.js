const express = require("express");
const router = express.Router();
const { System_type } = require("../models");

router.get("/", async (req, res) => {
    const SystemType = await System_type.findAll();
    res.json(SystemType);
});

router.post("/", async(req, res) => {
    const { state, changedBy } = req.body;
    await System_type.create({ state, changedBy });
    res.send("system type changed");
});

router.get("/latest", async (req, res) => {
  try {
    const stateData = await System_type.findAll();

    const latestData = stateData.slice(-1);

    res.json(latestData);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

router.get("/desc", async (req, res) => {
  try {
    const sensorData = await System_type.findAll({
      order: [["id_system", "DESC"]],
    });

    res.json(sensorData);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;
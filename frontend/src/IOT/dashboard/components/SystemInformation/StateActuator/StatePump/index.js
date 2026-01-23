import statePump from "IOT/dashboard/components/SystemInformation/StateActuator/StatePump/data";
import ActuatorStateCard from "IOT/dashboard/components/SystemInformation/StateActuator";

import { getCurrentUser } from "IOT/authentication/services";
import MDBox from "components/MDBox";
import MDButton from "components/MDButton";
import MDInput from "components/MDInput";
import MDTypography from "components/MDTypography";

import StateSystem from "IOT/dashboard/components/SystemInformation/SystemMode/Mode/data";

import axios from "axios";

import { useState, useEffect } from "react";
function StatePump() {
  const { state, setState, since, threshold, setThreshold } = statePump();
  const user = getCurrentUser();
  const { mode } = StateSystem();

  const [newThreshold, setNewThreshold] = useState("");
  useEffect(() => {
    if (threshold !== null) {
      setNewThreshold(threshold);
    }
  }, [threshold]);
  const handleTogglePump = async () => {
    const newState = state === "ON" ? "OFF" : "ON";

    try {
      await axios.post("http://10.110.88.58:3001/state-pompa", {
        state: newState.toLowerCase(),
        changedBy: user.id_user,
      });

      setState(newState);
    } catch (error) {
      console.error("Failed to update state pump", error);
    }
  };

  const handleUpdateThreshold = async () => {
    try {
      await axios.post("http://10.110.88.58:3001/threshold-moisture", {
        value: Number(newThreshold),
        changedBy: user.id_user,
      });

      setThreshold(Number(newThreshold)); // realtime update
    } catch (error) {
      console.error("Failed to update threshold", error);
    }
  };

  if (user.role === "user") {
    return (
      <ActuatorStateCard
        icon="water_drop"
        title="Water Pump"
        state={state}
        since={since}
        threshold={threshold !== null ? `${threshold}%` : "--"}
      />
    );
  }
  if (user.role === "admin") {
    return (
      <MDBox display="flex" flexDirection="column" gap={2}>
        <ActuatorStateCard
          icon="water_drop"
          title="Water Pump"
          state={state}
          since={since}
          threshold={threshold !== null ? `${threshold}%` : "--"}
        />
        <MDBox display="flex" justifyContent="center">
          <MDButton
            variant={state === "ON" ? "outlined" : "gradient"}
            color={state === "ON" ? "error" : "info"}
            onClick={handleTogglePump}
            disabled={mode !== "manual"}
            fullWidth
            sx={{ height: 45, borderRadius: 2 }}
          >
            {state === "ON" ? "Stop Pump" : "Start Pump"}
          </MDButton>
        </MDBox>

        <MDBox>
          <MDBox display="flex" gap={1}>
            <MDInput
              variant="standard" // Lebih minimalis dibanding 'outlined'
              type="number"
              label="Set Threshold %"
              value={newThreshold}
              onChange={(e) => setNewThreshold(e.target.value)}
              disabled={mode !== "manual"}
              fullWidth
            />
            <MDButton
              variant="text" // Hanya teks agar tidak berebut perhatian dengan tombol utama
              color="info"
              onClick={handleUpdateThreshold}
              disabled={mode !== "manual" || !newThreshold}
              sx={{ minWidth: 80 }}
            >
              Update
            </MDButton>
          </MDBox>

          {/* FOOTNOTE MINIMALIS */}
          {mode !== "manual" && (
            <MDTypography
              variant="caption"
              color="secondary"
              sx={{ display: "block", mt: 1, textAlign: "center", opacity: 0.7 }}
            >
              Mode auto aktif (kontrol terkunci)
            </MDTypography>
          )}
        </MDBox>
      </MDBox>
    );
  }
}

export default StatePump;

import { useState, useEffect } from "react";
import stateLed from "IOT/dashboard/components/SystemInformation/StateActuator/StateLed/data";
import ActuatorStateCard from "IOT/dashboard/components/SystemInformation/StateActuator";

import { getCurrentUser } from "IOT/authentication/services";
import MDBox from "components/MDBox";
import MDButton from "components/MDButton";
import MDInput from "components/MDInput";
import MDTypography from "components/MDTypography";

import StateSystem from "IOT/dashboard/components/SystemInformation/SystemMode/Mode/data";

import axios from "axios";

function StateLed() {
  const { state, setState, since, threshold, setThreshold } = stateLed();
  const user = getCurrentUser();
  const { mode } = StateSystem();
  const [newThreshold, setNewThreshold] = useState("");
  useEffect(() => {
    if (threshold !== null) {
      setNewThreshold(threshold);
    }
  }, [threshold]);
  const handleToggleLed = async () => {
    const newState = state === "ON" ? "OFF" : "ON";

    try {
      await axios.post("http://10.110.88.58:3001/state-led", {
        state: newState.toLowerCase(),
        changedBy: user.id_user,
      });

      setState(newState);
    } catch (error) {
      console.error("Failed to update state led", error);
    }
  };

  const handleUpdateThreshold = async () => {
    try {
      await axios.post("http://10.110.88.58:3001/threshold-lux", {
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
        icon="light_mode"
        title="LED Grow Light"
        state={state}
        since={since}
        threshold={threshold !== null ? `${threshold} lux` : "--"}
      />
    );
  }
  if (user.role === "admin") {
    return (
      <MDBox display="flex" flexDirection="column" gap={2}>
        <ActuatorStateCard
          icon="light_mode"
          title="LED Grow Light"
          state={state}
          since={since}
          threshold={threshold !== null ? `${threshold} lux` : "--"}
        />
        <MDBox display="flex" justifyContent="center">
          <MDButton
            variant={state === "ON" ? "outlined" : "gradient"}
            color={state === "ON" ? "error" : "info"}
            onClick={handleToggleLed}
            disabled={mode !== "manual"}
            fullWidth
            sx={{ height: 45, borderRadius: 2 }}
          >
            {state === "ON" ? "Stop Ventilation" : "Start Ventilation"}
          </MDButton>
        </MDBox>
        <MDBox>
          <MDBox display="flex" gap={1}>
            <MDInput
              variant="standard" // Lebih minimalis dibanding 'outlined'
              type="number"
              label="Set Threshold lux"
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

export default StateLed;

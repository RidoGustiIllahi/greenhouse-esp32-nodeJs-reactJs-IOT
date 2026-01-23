import { useState, useEffect } from "react";
import axios from "axios";

import stateServo from "IOT/dashboard/components/SystemInformation/StateActuator/StateServo/data";
import ActuatorStateCard from "IOT/dashboard/components/SystemInformation/StateActuator";

import StateSystem from "IOT/dashboard/components/SystemInformation/SystemMode/Mode/data";
import { getCurrentUser } from "IOT/authentication/services";

import MDBox from "components/MDBox";
import MDButton from "components/MDButton";
import MDInput from "components/MDInput";
import MDTypography from "components/MDTypography";

function StateServo() {
  const { state, setState, since, threshold, setThreshold } = stateServo();
  const { mode } = StateSystem();
  const user = getCurrentUser();

  const [newThreshold, setNewThreshold] = useState("");

  // Sinkronkan input dengan threshold terbaru
  useEffect(() => {
    if (threshold !== null) {
      setNewThreshold(threshold);
    }
  }, [threshold]);

  const handleToggleServo = async () => {
    const newState = state === "ON" ? "OFF" : "ON";

    try {
      await axios.post("http://10.110.88.58:3001/state-servo", {
        state: newState.toLowerCase(),
        changedBy: user.id_user,
      });

      setState(newState);
    } catch (error) {
      console.error("Failed to update servo state", error);
    }
  };

  const handleUpdateThreshold = async () => {
    try {
      await axios.post("http://10.110.88.58:3001/threshold-temperature", {
        value: Number(newThreshold),
        changedBy: user.id_user,
      });

      setThreshold(Number(newThreshold)); // realtime update
    } catch (error) {
      console.error("Failed to update threshold", error);
    }
  };

  // ================= USER =================
  if (user.role === "user") {
    return (
      <ActuatorStateCard
        icon="settings"
        title="Servo Motor"
        state={state}
        since={since}
        threshold={threshold !== null ? `${threshold}°C` : "--"}
      />
    );
  }

  // ================= ADMIN =================
  if (user.role === "admin") {
    return (
      <MDBox display="flex" flexDirection="column" gap={3}>
        <ActuatorStateCard
          icon="settings"
          title="Ventilation Control"
          state={state}
          since={since}
          threshold={threshold !== null ? `${threshold}°C` : "--"}
        />

        {/* TOGGLE BUTTON - MINIMALIST */}
        <MDBox display="flex" justifyContent="center">
          <MDButton
            variant={state === "ON" ? "outlined" : "gradient"}
            color={state === "ON" ? "error" : "info"}
            onClick={handleToggleServo}
            disabled={mode !== "manual"}
            fullWidth
            sx={{ height: 45, borderRadius: 2 }}
          >
            {state === "ON" ? "Stop Ventilation" : "Start Ventilation"}
          </MDButton>
        </MDBox>

        {/* THRESHOLD FORM - CLEAN GROUP */}
        <MDBox>
          <MDBox display="flex" gap={1}>
            <MDInput
              variant="standard" // Lebih minimalis dibanding 'outlined'
              type="number"
              label="Set Threshold (°C)"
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

  return null;
}

export default StateServo;

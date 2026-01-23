import dataSystemMode from "IOT/dashboard/components/SystemInformation/SystemMode/Mode/data";
import SystemModeCard from "IOT/dashboard/components/SystemInformation/SystemMode";

import { getCurrentUser } from "IOT/authentication/services";
import { useState } from "react";
import MDBox from "components/MDBox";
import MDButton from "components/MDButton";
import Icon from "@mui/material/Icon";

import axios from "axios";

function StateSystem() {
  const { mode, setMode, since, color, icon } = dataSystemMode();
  const user = getCurrentUser();
  const handleToggleMode = async () => {
    const newState = mode === "auto" ? "manual" : "auto";

    try {
      await axios.post("http://10.110.88.58:3001/system-type", {
        state: newState,
        changedBy: user.id_user,
      });

      setMode(newState); // UPDATE STATE YANG SAMA
    } catch (error) {
      console.error("Failed to update system state", error);
    }
  };

  if (user.role === "user") {
    return <SystemModeCard icon={icon} color={color} mode={mode} since={since} />;
  }
  if (user.role === "admin") {
    return (
      <MDBox display="flex" flexDirection="column" gap={2}>
        <SystemModeCard icon={icon} color={color} mode={mode} since={since} />
        <MDBox display="flex" justifyContent="center">
          <MDButton
            variant={mode === "auto" ? "outlined" : "gradient"}
            color={mode === "auto" ? "error" : "info"}
            onClick={handleToggleMode}
            fullWidth
            sx={{ height: 45, borderRadius: 2 }}
            startIcon={
              <Icon sx={{ fontWeight: "bold" }}>
                {mode === "auto" ? "settings_suggest" : "sync"}
              </Icon>
            }
          >
            {mode === "auto" ? "Switch to Manual" : "Switch to Auto"}
          </MDButton>
        </MDBox>
      </MDBox>
    );
  }
}

export default StateSystem;

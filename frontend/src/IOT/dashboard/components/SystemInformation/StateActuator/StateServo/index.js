import stateServo from "IOT/dashboard/components/SystemInformation/StateActuator/StateServo/data";
import ActuatorStateCard from "IOT/dashboard/components/SystemInformation/StateActuator";

import { getCurrentUser } from "IOT/authentication/services";
import MDBox from "components/MDBox";
import MDButton from "components/MDButton";

import StateSystem from "IOT/dashboard/components/SystemInformation/SystemMode/Mode/data";

import axios from "axios";
import MDInput from "components/MDInput";

function StateServo() {
  const { state, setState, since, threshold } = stateServo();
  const user = getCurrentUser();
  const { mode } = StateSystem();
  const handleToggleMode = async () => {
    const newState = state === "ON" ? "OFF" : "ON";

    try {
      await axios.post("http://localhost:3001/state-servo", {
        state: newState.toLowerCase(),
        changedBy: user.id_user,
      });

      setState(newState);
    } catch (error) {
      console.error("Failed to update state servo", error);
    }
  };

  if (user.role === "user") {
    return (
      <ActuatorStateCard
        icon="settings"
        title="Servo Motor"
        state={state}
        since={since}
        threshold={threshold}
      />
    );
  }
  if (user.role === "admin") {
    return (
      <MDBox display="flex" flexDirection="column" gap={2}>
        <ActuatorStateCard
          icon="settings"
          title="Servo Motor"
          state={state}
          since={since}
          threshold={threshold}
        />
        <MDBox display="flex" justifyContent="center" alignItems="center">
          <MDButton
            variant="contained"
            color={state === "on" ? "warning" : "info"}
            onClick={handleToggleMode}
            disabled={mode !== "manual"}
            circular
            sx={{
              px: 4,
              boxShadow: 3,
              textTransform: "none",
              fontWeight: "bold",
            }}
          >
            {state === "ON" ? "Turn OFF Ventilation" : "Turn On Ventilation"}
          </MDButton>
        </MDBox>
        <MDBox>
          <MDInput></MDInput>
          <MDButton></MDButton>
        </MDBox>
      </MDBox>
    );
  }
}

export default StateServo;

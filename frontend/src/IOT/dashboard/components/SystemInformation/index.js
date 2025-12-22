import Card from "@mui/material/Card";

import MDBox from "components/MDBox";
import MDTypography from "components/MDTypography";

import StateServo from "IOT/dashboard/components/SystemInformation/StateActuator/StateServo";
import StateLed from "IOT/dashboard/components/SystemInformation/StateActuator/StateLed";
import StatePump from "IOT/dashboard/components/SystemInformation/StateActuator/StatePump";
import StateSystem from "IOT/dashboard/components/SystemInformation/SystemMode/Mode";

function SystemInformation() {
  return (
    <Card sx={{ height: "100%" }}>
      <MDBox pt={3} px={3}>
        <MDTypography variant="h6" fontWeight="medium">
          System Information
        </MDTypography>
        <MDBox>
          <MDTypography variant="button" color="text" fontWeight="regular">
            System Mode & State Actuator
          </MDTypography>
        </MDBox>
      </MDBox>
      <MDBox p={2}>
        <StateSystem />
      </MDBox>
      <MDBox p={2}>
        <StateServo />
      </MDBox>
      <MDBox p={2}>
        <StateLed />
      </MDBox>
      <MDBox p={2}>
        <StatePump />
      </MDBox>
    </Card>
  );
}

export default SystemInformation;

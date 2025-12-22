import Grid from "@mui/material/Grid";
import MDBox from "components/MDBox";
import DashboardLayout from "examples/LayoutContainers/DashboardLayout";
import DashboardNavbar from "examples/Navbars/DashboardNavbar";
import Footer from "examples/Footer";

import TempChart from "IOT/dashboard/components/Chart/TempChart";
import HumiChart from "IOT/dashboard/components/Chart/HumiChart";
import LuxChart from "IOT/dashboard/components/Chart/LuxChart";
import MoistChart from "IOT/dashboard/components/Chart/MoistChart";

import SystemInformation from "IOT/dashboard/components/SystemInformation";
import { getCurrentUser } from "IOT/authentication/services";
import { Navigate } from "react-router-dom";

function Dashboard() {
  const user = getCurrentUser();
  if (!user) {
    return <Navigate to="/iot-authentication/sign-in" />;
  }

  return (
    <DashboardLayout>
      <DashboardNavbar />
      <MDBox py={3}>
        <MDBox>
          <Grid container spacing={3} mb={3}>
            <Grid item xs={12} md={6} lg={8}>
              <Grid container spacing={3}>
                <Grid item xs={12} md={6} lg={6}>
                  <MDBox mb={3}>
                    <TempChart />
                  </MDBox>
                </Grid>
                <Grid item xs={12} md={6} lg={6}>
                  <MDBox mb={3}>
                    <HumiChart />
                  </MDBox>
                </Grid>
                <Grid item xs={12} md={6} lg={6}>
                  <MDBox mb={3}>
                    <LuxChart />
                  </MDBox>
                </Grid>
                <Grid item xs={12} md={6} lg={6}>
                  <MDBox mb={3}>
                    <MoistChart />
                  </MDBox>
                </Grid>
              </Grid>
            </Grid>
            <Grid item xs={12} md={6} lg={4}>
              <SystemInformation />
            </Grid>
          </Grid>
        </MDBox>
      </MDBox>
      <Footer />
    </DashboardLayout>
  );
}
export default Dashboard;

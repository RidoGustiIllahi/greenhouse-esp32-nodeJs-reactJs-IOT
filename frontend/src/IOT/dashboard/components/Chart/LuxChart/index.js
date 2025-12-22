import MDBox from "components/MDBox";
import MDTypography from "components/MDTypography";

import luxChart from "IOT/dashboard/data/chart/LuxChart";
import ReportsLineChart from "IOT/examples/Chart/ReportsLineChart";

import { timeAgo } from "IOT/utils/timeAgo";

function LuxChart() {
  const { lux, currentLux, lastUpdate } = luxChart();
  return (
    <MDBox>
      <MDTypography variant="h6" fontWeight="medium" mb={3}>
        Chart Intensitas Cahaya
      </MDTypography>

      <ReportsLineChart
        color="warning"
        title={`${currentLux ?? "--"} lumen`}
        description="Lux over time"
        date={`Updated ${timeAgo(lastUpdate)}`}
        chart={lux}
      />
    </MDBox>
  );
}

export default LuxChart;

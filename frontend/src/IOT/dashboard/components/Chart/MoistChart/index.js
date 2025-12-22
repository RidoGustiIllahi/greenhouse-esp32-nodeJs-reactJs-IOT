import MDBox from "components/MDBox";
import MDTypography from "components/MDTypography";

import moistChart from "IOT/dashboard/data/chart/MoistChart";
import ReportsLineChart from "IOT/examples/Chart/ReportsLineChart";

import { timeAgo } from "IOT/utils/timeAgo";

function MoistChart() {
  const { moist, currentMoist, lastUpdate } = moistChart();
  return (
    <MDBox>
      <MDTypography variant="h6" fontWeight="medium" mb={3}>
        Chart Kelembapan Tanah
      </MDTypography>
      <ReportsLineChart
        color="dark"
        title={`${currentMoist ?? "--"} %`}
        description="Moisture over time"
        date={`Updated ${timeAgo(lastUpdate)}`}
        chart={moist}
      />
    </MDBox>
  );
}

export default MoistChart;

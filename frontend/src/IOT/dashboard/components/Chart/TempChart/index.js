import MDBox from "components/MDBox";
import MDTypography from "components/MDTypography";

import tempChart from "IOT/dashboard/data/chart/TempChart";
import ReportsLineChart from "IOT/examples/Chart/ReportsLineChart";

import { timeAgo } from "IOT/utils/timeAgo";

function TempChart() {
  const { temperature, currentTemp, lastUpdate } = tempChart();
  return (
    <MDBox>
      <MDTypography variant="h6" fontWeight="medium" mb={3}>
        Chart Temperature Ruangan
      </MDTypography>
      <ReportsLineChart
        color="info"
        title={`${currentTemp ?? "--"} °C`}
        description="Temperature over time"
        date={`Updated ${timeAgo(lastUpdate)}`}
        chart={temperature}
      />
    </MDBox>
  );
}

export default TempChart;

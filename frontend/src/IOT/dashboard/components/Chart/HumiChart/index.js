import MDBox from "components/MDBox";
import MDTypography from "components/MDTypography";

import tempChart from "IOT/dashboard/data/chart/TempChart";
import ReportsLineChart from "IOT/examples/Chart/ReportsLineChart";

import { timeAgo } from "IOT/utils/timeAgo";

function HumiChart() {
  const { humidity, currentHumi, lastUpdate } = tempChart();
  return (
    <MDBox>
      <MDTypography variant="h6" fontWeight="medium" mb={3}>
        Chart Kelembapan Ruangan
      </MDTypography>

      <ReportsLineChart
        color="success"
        title={`${currentHumi ?? "--"} %`}
        description="Humidity over time"
        date={`Updated ${timeAgo(lastUpdate)}`}
        chart={humidity}
      />
    </MDBox>
  );
}

export default HumiChart;

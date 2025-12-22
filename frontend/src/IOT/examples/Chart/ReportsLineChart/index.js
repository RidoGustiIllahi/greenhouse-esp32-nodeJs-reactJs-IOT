import { useMemo } from "react";
import PropTypes from "prop-types";
import { Line } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler,
} from "chart.js";

// @mui material components
import Card from "@mui/material/Card";
import Divider from "@mui/material/Divider";
import Icon from "@mui/material/Icon";

// Material Dashboard 2 React components
import MDBox from "components/MDBox";
import MDTypography from "components/MDTypography";

// ReportsLineChart configurations
import configs from "IOT/examples/Chart/ReportsLineChart/configs";

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler
);

function ReportsLineChart({ color, title, description, date, chart }) {
  const { data, options } = useMemo(
    () => configs(chart.labels ?? [], chart.datasets ?? {}),
    [chart.labels, chart.datasets]
  );

  return (
    <Card
      sx={{
        height: "100%",
        transition: "transform 300ms cubic-bezier(0.4, 0, 0.2, 1)",
        "&:hover": {
          transform: "translateY(-5px)", // Efek melayang saat hover
        },
      }}
    >
      <MDBox padding="1rem">
        {/* Floating Chart Header */}
        <MDBox
          variant="gradient"
          bgColor={color}
          borderRadius="xl" // Lebih halus dari 'lg'
          coloredShadow={color}
          py={2}
          pr={0.5}
          mt={-5}
          height="12.5rem"
          sx={{
            transition: "all 300ms ease",
            "&:hover": {
              filter: "brightness(1.05)", // Memberikan sedikit kilau saat hover
            },
          }}
        >
          <Line data={data} options={options} />
        </MDBox>

        {/* Info Section */}
        <MDBox pt={3} pb={1} px={1}>
          <MDTypography variant="h6" textTransform="capitalize" fontWeight="bold">
            {title}
          </MDTypography>

          <MDBox mb={2}>
            <MDTypography component="div" variant="button" color="text" fontWeight="regular">
              {description}
            </MDTypography>
          </MDBox>

          <Divider sx={{ my: 1.5, opacity: 0.5 }} />

          {/* Footer Section */}
          <MDBox display="flex" alignItems="center">
            <MDTypography
              variant="button"
              color="text"
              lineHeight={1}
              sx={{ display: "flex", mt: 0 }}
            >
              <Icon sx={{ fontSize: "16px !important", mr: 0.5 }}>schedule</Icon>
            </MDTypography>
            <MDTypography variant="button" color="text" fontWeight="light" fontSize="0.75rem">
              {date}
            </MDTypography>
          </MDBox>
        </MDBox>
      </MDBox>
    </Card>
  );
}

// Setting default values for the props
ReportsLineChart.defaultProps = {
  color: "info",
  description: "",
};

// Typechecking props
ReportsLineChart.propTypes = {
  color: PropTypes.oneOf(["primary", "secondary", "info", "success", "warning", "error", "dark"]),
  title: PropTypes.string.isRequired,
  description: PropTypes.oneOfType([PropTypes.string, PropTypes.node]),
  date: PropTypes.string.isRequired,
  chart: PropTypes.objectOf(PropTypes.oneOfType([PropTypes.array, PropTypes.object])).isRequired,
};

export default ReportsLineChart;

import PropTypes from "prop-types";

import Card from "@mui/material/Card";
import Icon from "@mui/material/Icon";

import MDBox from "components/MDBox";
import MDTypography from "components/MDTypography";

function SystemModeCard({ color, icon, mode, since }) {
  // Logika warna dinamis berdasarkan mode jika ingin otomatis
  const statusColor = mode === "Auto" ? "success" : "warning";

  return (
    <Card
      sx={{
        transition: "all 300ms cubic-bezier(0.4, 0, 0.2, 1)",
        "&:hover": {
          transform: "translateY(-4px)",
          boxShadow: ({ boxShadows: { lg } }) => lg,
        },
      }}
    >
      <MDBox p={2} display="flex" alignItems="center">
        {/* Container Icon dengan Gradient */}
        <MDBox
          display="flex"
          alignItems="center"
          justifyContent="center"
          variant="gradient"
          bgColor={color}
          color="white"
          width="3.25rem"
          height="3.25rem"
          borderRadius="xl" // Lebih bulat sedikit (extra large)
          shadow="md"
          mr={2}
        >
          <Icon fontSize="medium">{icon}</Icon>
        </MDBox>

        {/* Text Area */}
        <MDBox lineHeight={1} flex={1}>
          <MDTypography
            variant="caption"
            fontWeight="bold"
            color="text"
            textTransform="uppercase"
            opacity={0.7}
          >
            Sistem Mode
          </MDTypography>
          <MDBox display="flex" alignItems="center">
            <MDTypography variant="h5" fontWeight="bold" color="dark" sx={{ mr: 1 }}>
              {mode}
            </MDTypography>
            <MDBox width="8px" height="8px" borderRadius="50%" bgColor={statusColor} />
          </MDBox>
          {since && (
            <MDTypography
              variant="caption"
              color="text"
              fontWeight="regular"
              sx={{ display: "block", mt: 0.5 }}
            >
              <span style={{ fontWeight: "600" }}>{since}</span>
            </MDTypography>
          )}
        </MDBox>
      </MDBox>
    </Card>
  );
}

// Default props
SystemModeCard.defaultProps = {
  color: "info",
  mode: "Auto",
  since: "",
};

// PropTypes
SystemModeCard.propTypes = {
  color: PropTypes.oneOf(["primary", "secondary", "info", "success", "warning", "error", "dark"]),
  icon: PropTypes.node.isRequired,
  mode: PropTypes.oneOf(["Auto", "Manual"]).isRequired,
  since: PropTypes.string,
};

export default SystemModeCard;

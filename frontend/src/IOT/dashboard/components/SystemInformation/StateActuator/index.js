import PropTypes from "prop-types";

// @mui material components
import Card from "@mui/material/Card";
import Icon from "@mui/material/Icon";
import { keyframes } from "@mui/system";

// Material Dashboard components
import MDBox from "components/MDBox";
import MDTypography from "components/MDTypography";

// Animasi untuk efek "bekerja" saat status ON
const pulse = keyframes`
  0% { transform: scale(1); opacity: 1; }
  50% { transform: scale(1.05); opacity: 0.8; }
  100% { transform: scale(1); opacity: 1; }
`;

function ActuatorStateCard({ icon, title, state, since, threshold }) {
  const isOn = state === "ON";
  const mainColor = isOn ? "success" : "secondary"; // OFF menggunakan warna abu-abu agar lebih netral

  return (
    <Card
      sx={{
        height: "100%",
        overflow: "hidden",
        position: "relative",
        // Background halus jika ON
        backgroundColor: isOn ? "rgba(76, 175, 80, 0.03)" : "inherit",
      }}
    >
      <MDBox p={2} display="flex" alignItems="center">
        {/* Container Icon */}
        <MDBox
          display="flex"
          alignItems="center"
          justifyContent="center"
          width="3.5rem"
          height="3.5rem"
          borderRadius="xl"
          variant="gradient"
          bgColor={mainColor}
          color="white"
          coloredShadow={mainColor}
          mr={2}
          sx={{
            animation: isOn ? `${pulse} 2s infinite ease-in-out` : "none",
          }}
        >
          <Icon fontSize="medium">{icon}</Icon>
        </MDBox>

        {/* Content Area */}
        <MDBox flexGrow={1} lineHeight={1}>
          <MDTypography
            variant="caption"
            fontWeight="bold"
            color="text"
            textTransform="uppercase"
            opacity={0.7}
          >
            {title}
          </MDTypography>

          <MDBox display="flex" alignItems="baseline" mt={0.5}>
            <MDTypography
              variant="h5"
              fontWeight="bold"
              color={isOn ? "success" : "dark"}
              sx={{ mr: 1 }}
            >
              {state}
            </MDTypography>

            {threshold && (
              <MDTypography variant="caption" color="text" fontWeight="medium">
                Threshold : {threshold}
              </MDTypography>
            )}
          </MDBox>

          {since && (
            <MDBox mt={0.5} display="flex" alignItems="center">
              <Icon sx={{ fontSize: "12px !important", mr: 0.5, color: "inherit" }}>history</Icon>
              <MDTypography variant="caption" color="text" fontWeight="light">
                {since}
              </MDTypography>
            </MDBox>
          )}
        </MDBox>
      </MDBox>

      {/* Decorative Glow Line (opsional, memberikan aksen di bawah) */}
      <MDBox
        position="absolute"
        bottom={0}
        left={0}
        width="100%"
        height="4px"
        bgColor={isOn ? "success" : "transparent"}
        opacity={0.5}
      />
    </Card>
  );
}

// Default props
ActuatorStateCard.defaultProps = {
  color: "info",
  state: "OFF",
  since: "",
  threshold: "",
};

// PropTypes
ActuatorStateCard.propTypes = {
  icon: PropTypes.node.isRequired,
  title: PropTypes.string.isRequired,
  state: PropTypes.oneOf(["ON", "OFF", "--"]).isRequired,
  since: PropTypes.string,
  threshold: PropTypes.string,
  color: PropTypes.oneOf(["primary", "secondary", "info", "success", "warning", "error", "dark"]),
};

export default ActuatorStateCard;

import { useEffect, useState } from "react";
import PropTypes from "prop-types";

// MUI
import Card from "@mui/material/Card";
import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell from "@mui/material/TableCell";
import TableContainer from "@mui/material/TableContainer";
import TableRow from "@mui/material/TableRow";
import CircularProgress from "@mui/material/CircularProgress";
import Grid from "@mui/material/Grid";

// Layout & Navigation
import DashboardLayout from "examples/LayoutContainers/DashboardLayout";
import DashboardNavbar from "examples/Navbars/DashboardNavbar";
import Footer from "examples/Footer";

// MD Components
import MDBox from "components/MDBox";
import MDTypography from "components/MDTypography";

function ApiTable({ title, columns, fetcher, rowKey }) {
  const [rows, setRows] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let isMounted = true;
    if (fetcher) {
      setLoading(true);
      fetcher()
        .then((data) => {
          if (isMounted) {
            setRows(data || []);
            setLoading(false);
          }
        })
        .catch((err) => {
          console.error("Fetch error:", err);
          if (isMounted) setLoading(false);
        });
    }
    return () => {
      isMounted = false;
    };
  }, [fetcher]);

  return (
    <DashboardLayout>
      <DashboardNavbar />
      <MDBox pt={6} pb={3}>
        <Grid container spacing={6}>
          <Grid item xs={12}>
            <Card>
              {/* Header Tabel dengan Efek Gradient Melayang */}
              <MDBox
                mx={2}
                mt={-3}
                py={3}
                px={2}
                variant="gradient"
                bgColor="info"
                borderRadius="lg"
                coloredShadow="info"
              >
                <MDTypography variant="h6" color="white">
                  {title}
                </MDTypography>
              </MDBox>

              <MDBox pt={3}>
                {loading ? (
                  <MDBox p={6} display="flex" justifyContent="center">
                    <CircularProgress color="info" />
                  </MDBox>
                ) : (
                  <TableContainer sx={{ boxShadow: "none" }}>
                    <Table>
                      <MDBox component="thead">
                        <TableRow>
                          {columns.map((col) => (
                            <TableCell
                              key={col.field}
                              component="th"
                              sx={{
                                width: col.width || "auto",
                                textAlign: "left",
                                borderBottom: "1.125px solid #f0f2f5",
                                py: 1.5,
                                px: 3,
                              }}
                            >
                              <MDTypography
                                variant="caption"
                                fontWeight="bold"
                                color="secondary"
                                sx={{ textTransform: "uppercase", opacity: 0.7 }}
                              >
                                {col.headerName}
                              </MDTypography>
                            </TableCell>
                          ))}
                        </TableRow>
                      </MDBox>

                      <TableBody>
                        {rows.length === 0 ? (
                          <TableRow>
                            <TableCell colSpan={columns.length} align="center" sx={{ py: 5 }}>
                              <MDTypography variant="button" color="text" fontWeight="regular">
                                Tidak ada data ditemukan
                              </MDTypography>
                            </TableCell>
                          </TableRow>
                        ) : (
                          rows.map((row, index) => (
                            <TableRow
                              key={row[rowKey] ?? `${rowKey}-${index}`}
                              sx={{
                                "&:hover": { backgroundColor: "#f8f9fa" },
                                transition: "background-color 0.2s ease",
                              }}
                            >
                              {columns.map((col) => (
                                <TableCell
                                  key={col.field}
                                  sx={{
                                    borderBottom: "1.125px solid #f0f2f5",
                                    py: 1.5,
                                    px: 3,
                                  }}
                                >
                                  <MDTypography variant="button" fontWeight="regular" color="text">
                                    {col.render ? col.render(row) : row[col.field]}
                                  </MDTypography>
                                </TableCell>
                              ))}
                            </TableRow>
                          ))
                        )}
                      </TableBody>
                    </Table>
                  </TableContainer>
                )}
              </MDBox>
            </Card>
          </Grid>
        </Grid>
      </MDBox>
      <Footer />
    </DashboardLayout>
  );
}

ApiTable.propTypes = {
  title: PropTypes.string,
  columns: PropTypes.arrayOf(
    PropTypes.shape({
      field: PropTypes.string.isRequired,
      headerName: PropTypes.string.isRequired,
      render: PropTypes.func,
      width: PropTypes.string,
    })
  ).isRequired,
  fetcher: PropTypes.func.isRequired,
  rowKey: PropTypes.string,
};

ApiTable.defaultProps = {
  title: "Table",
  rowKey: "id",
};

export default ApiTable;

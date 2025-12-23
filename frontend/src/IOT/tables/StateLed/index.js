import ApiTable from "IOT/tables";
import { fetchDevices } from "IOT/tables/StateLed/data";

const deviceColumns = [
  { field: "id_led", headerName: "ID" },
  { field: "state", headerName: "ON/OFF" },
  { field: "changedBy", headerName: "Changed By (ID User)" },
  { field: "createdAt", headerName: "Timestamps" },
];

function DeviceTable() {
  return <ApiTable title="Data State LED" columns={deviceColumns} fetcher={fetchDevices} />;
}

export default DeviceTable;

import ApiTable from "IOT/tables";
import { fetchDevices } from "IOT/tables/SystemState/data";

const deviceColumns = [
  { field: "id_system", headerName: "ID" },
  { field: "state", headerName: "AUTO/MANUAL" },
  { field: "changedBy", headerName: "Changed By (ID User)" },
  { field: "createdAt", headerName: "Timestamps" },
];

function DeviceTable() {
  return <ApiTable title="Data System Type" columns={deviceColumns} fetcher={fetchDevices} />;
}

export default DeviceTable;

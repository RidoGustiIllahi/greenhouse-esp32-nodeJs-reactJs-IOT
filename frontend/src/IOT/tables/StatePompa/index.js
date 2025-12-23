import ApiTable from "IOT/tables";
import { fetchDevices } from "IOT/tables/StatePompa/data";

const deviceColumns = [
  { field: "id_pompa", headerName: "ID" },
  { field: "state", headerName: "ON/OFF" },
  { field: "changedBy", headerName: "Changed By (ID User)" },
  { field: "createdAt", headerName: "Timestamps" },
];

function DeviceTable() {
  return <ApiTable title="Data State Pump" columns={deviceColumns} fetcher={fetchDevices} />;
}

export default DeviceTable;

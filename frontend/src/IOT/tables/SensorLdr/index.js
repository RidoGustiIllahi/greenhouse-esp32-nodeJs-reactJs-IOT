import ApiTable from "IOT/tables";
import { fetchDevices } from "IOT/tables/SensorLdr/data";

const deviceColumns = [
  { field: "id_ldr", headerName: "ID" },
  { field: "lux", headerName: "Lux" },
  { field: "createdAt", headerName: "Timestamps" },
];

function DeviceTable() {
  return <ApiTable title="Data Sensor LDR" columns={deviceColumns} fetcher={fetchDevices} />;
}

export default DeviceTable;

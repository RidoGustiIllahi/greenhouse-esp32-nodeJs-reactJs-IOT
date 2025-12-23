import ApiTable from "IOT/tables";
import { fetchDevices } from "IOT/tables/SensorSoil/data";

const deviceColumns = [
  { field: "id_soil", headerName: "ID" },
  { field: "moisture", headerName: "Moisture" },
  { field: "createdAt", headerName: "Timestamps" },
];

function DeviceTable() {
  return <ApiTable title="Data Sensor Soil" columns={deviceColumns} fetcher={fetchDevices} />;
}

export default DeviceTable;

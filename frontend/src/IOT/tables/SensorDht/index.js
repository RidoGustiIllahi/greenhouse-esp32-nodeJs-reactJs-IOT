import ApiTable from "IOT/tables";
import { fetchDevices } from "IOT/tables/SensorDht/data";

const deviceColumns = [
  { field: "id_dht", headerName: "ID" },
  { field: "temperature", headerName: "Temperature" },
  { field: "humidity", headerName: "Humidity" },
  { field: "createdAt", headerName: "Timestamps" },
];

function DeviceTable() {
  return <ApiTable title="Data Sensor DHT" columns={deviceColumns} fetcher={fetchDevices} />;
}

export default DeviceTable;

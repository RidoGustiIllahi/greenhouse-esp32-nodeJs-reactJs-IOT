import ApiTable from "IOT/tables";
import { fetchDevices } from "IOT/tables/StateServo/data";

const deviceColumns = [
  { field: "id_servo", headerName: "ID" },
  { field: "state", headerName: "ON/OFF" },
  { field: "changedBy", headerName: "Changed By (ID User)" },
  { field: "createdAt", headerName: "Timestamps" },
];

function DeviceTable() {
  return <ApiTable title="Data State Servo" columns={deviceColumns} fetcher={fetchDevices} />;
}

export default DeviceTable;

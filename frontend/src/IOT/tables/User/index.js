import ApiTable from "IOT/tables";
import { fetchDevices } from "IOT/tables/User/data";

const deviceColumns = [
  { field: "id_user", headerName: "ID" },
  { field: "username", headerName: "Username" },
  { field: "role", headerName: "Role" },
];

function DeviceTable() {
  return <ApiTable title="Data User" columns={deviceColumns} fetcher={fetchDevices} />;
}

export default DeviceTable;

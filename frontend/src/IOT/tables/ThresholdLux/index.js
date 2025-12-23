import ApiTable from "IOT/tables";
import { fetchDevices } from "IOT/tables/ThresholdLux/data";

const deviceColumns = [
  { field: "id_lux", headerName: "ID" },
  { field: "value", headerName: "Value Threshold(Lux)" },
  { field: "changedBy", headerName: "Changed By (ID User)" },
  { field: "createdAt", headerName: "Timestamps" },
];

function DeviceTable() {
  return <ApiTable title="Data Threshold Lux" columns={deviceColumns} fetcher={fetchDevices} />;
}

export default DeviceTable;

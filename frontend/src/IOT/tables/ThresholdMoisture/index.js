import ApiTable from "IOT/tables";
import { fetchDevices } from "IOT/tables/ThresholdMoisture/data";

const deviceColumns = [
  { field: "id_moisture", headerName: "ID" },
  { field: "value", headerName: "Value Threshold(%)" },
  { field: "changedBy", headerName: "Changed By (ID User)" },
  { field: "createdAt", headerName: "Timestamps" },
];

function DeviceTable() {
  return (
    <ApiTable title="Data Threshold Soil Moisture" columns={deviceColumns} fetcher={fetchDevices} />
  );
}

export default DeviceTable;

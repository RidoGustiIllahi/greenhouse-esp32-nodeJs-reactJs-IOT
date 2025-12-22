import statePump from "IOT/dashboard/components/SystemInformation/StateActuator/StatePump/data";
import ActuatorStateCard from "IOT/dashboard/components/SystemInformation/StateActuator";

function StatePump() {
  const { state, since, threshold } = statePump();

  return (
    <ActuatorStateCard
      icon="water_drop"
      title="Water Pump"
      state={state}
      since={since}
      threshold={threshold}
    />
  );
}

export default StatePump;

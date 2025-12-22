import stateLed from "IOT/dashboard/components/SystemInformation/StateActuator/StateLed/data";
import ActuatorStateCard from "IOT/dashboard/components/SystemInformation/StateActuator";

function StateLed() {
  const { state, since, threshold } = stateLed();

  return (
    <ActuatorStateCard
      icon="light_mode"
      title="LED Grow Light"
      state={state}
      since={since}
      threshold={threshold}
    />
  );
}

export default StateLed;

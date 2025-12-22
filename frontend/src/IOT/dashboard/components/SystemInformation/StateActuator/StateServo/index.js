import stateServo from "IOT/dashboard/components/SystemInformation/StateActuator/StateServo/data";
import ActuatorStateCard from "IOT/dashboard/components/SystemInformation/StateActuator";

function StateServo() {
  const { state, since, threshold } = stateServo();

  return (
    <ActuatorStateCard
      icon="settings"
      title="Servo Motor"
      state={state}
      since={since}
      threshold={threshold}
    />
  );
}

export default StateServo;

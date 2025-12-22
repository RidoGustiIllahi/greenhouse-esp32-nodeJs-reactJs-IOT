import dataSystemMode from "IOT/dashboard/components/SystemInformation/SystemMode/Mode/data";
import SystemModeCard from "IOT/dashboard/components/SystemInformation/SystemMode";

function StateSystem() {
  const { mode, since, color, icon } = dataSystemMode();

  return <SystemModeCard icon={icon} color={color} mode={mode} since={since} />;
}

export default StateSystem;

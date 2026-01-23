import { useEffect, useState } from "react";
import axios from "axios";

export default function luxChart() {
  const [lux, setLux] = useState({
    labels: [],
    datasets: {
      label: "Lux",
      data: [],
    },
  });

  const [currentLux, setCurrentLux] = useState(null);
  const [lastUpdate, setLastUpdated] = useState(null);

  const [loading, setLoading] = useState(true);

  const fetchLdrData = async () => {
    try {
      const res = await axios.get(`http://10.110.88.58:3001/sensor-ldr/latest`);

      const labels = res.data.map((d) => d.createdAt.substring(11, 16));

      const luxData = res.data.map((d) => d.lux);

      setLux({
        labels,
        datasets: {
          label: "Lux",
          data: luxData,
        },
      });
    } catch (err) {
      console.log("ERR FETCH:", err);
    } finally {
      setLoading(false);
    }
  };

  const fetchCurrentLdrData = async () => {
    try {
      const res = await axios.get("http://10.110.88.58:3001/sensor-ldr/now");
      const [latest] = res.data;
      if (latest) {
        setCurrentLux(latest.lux);
        setLastUpdated(latest.createdAt);
      }
    } catch (err) {
      console.log("ERR FETCH CURRENT:", err);
    }
  };

  useEffect(() => {
    fetchLdrData();
    fetchCurrentLdrData();
    const interval = setInterval(() => {
      fetchLdrData();
      fetchCurrentLdrData();
    }, 1000);
    return () => clearInterval(interval);
  }, []);
  return { lux, currentLux, lastUpdate, loading };
}

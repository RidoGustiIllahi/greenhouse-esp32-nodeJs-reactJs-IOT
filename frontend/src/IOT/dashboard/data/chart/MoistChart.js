import { useEffect, useState } from "react";
import axios from "axios";

export default function moistChart() {
  const [moist, setMoist] = useState({
    labels: [],
    datasets: {
      label: "Moisture",
      data: [],
    },
  });

  const [currentMoist, setCurrentMoist] = useState(null);
  const [lastUpdate, setLastUpdated] = useState(null);
  const [loading, setLoading] = useState(true);

  const fetchSoilData = async () => {
    try {
      const res = await axios.get(`http://10.110.88.58:3001/sensor-Soil/latest`);

      const labels = res.data.map((d) => d.createdAt.substring(11, 16));

      const moistureData = res.data.map((d) => d.moisture);

      setMoist({
        labels,
        datasets: {
          label: "Moisture",
          data: moistureData,
        },
      });
    } catch (err) {
      console.log("ERR FETCH:", err);
    } finally {
      setLoading(false);
    }
  };

  const fetchCurrentSoilData = async () => {
    try {
      const res = await axios.get("http://10.110.88.58:3001/sensor-soil/now");
      const [latest] = res.data;
      if (latest) {
        setCurrentMoist(latest.moisture);
        setLastUpdated(latest.createdAt);
      }
    } catch (err) {
      console.log("ERR FETCH CURRENT:", err);
    }
  };

  useEffect(() => {
    fetchSoilData();
    fetchCurrentSoilData();
    const interval = setInterval(() => {
      fetchSoilData();
      fetchCurrentSoilData();
    }, 1000);

    return () => clearInterval(interval);
  }, []);
  return { moist, currentMoist, lastUpdate, loading };
}

import axios from 'axios';


const api = axios.create({
    baseURL: 'http://10.0.2.2:3001',
});


export const getDHTLatest = () => api.get('/sensor-dht/latest');
export const getLDRLatest = () => api.get('/sensor-ldr/latest');
export const getSoilLatest = () => api.get('/sensor-soil/latest');


export const getDHTNow = () => api.get('/sensor-dht/now');
export const getLDRNow = () => api.get('/sensor-ldr/now');
export const getSoilNow = () => api.get('/sensor-soil/now');


export const getLedState = () => api.get('/state-led/latest');
export const getServoState = () => api.get('/state-servo/latest');
export const getPumpState = () => api.get('/state-pompa/latest');


export const getTempThreshold = () => api.get('/threshold-temperature/latest');
export const getLuxThreshold = () => api.get('/threshold-lux/latest');
export const getMoistThreshold = () => api.get('/threshold-moisture/latest');


export default api;
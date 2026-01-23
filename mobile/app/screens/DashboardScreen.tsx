import React, { useEffect, useState, useCallback } from 'react';
import {
    SafeAreaView,
    ScrollView,
    Text,
    View,
    StyleSheet,
    RefreshControl,
    ActivityIndicator,
    StatusBar
} from 'react-native';
import ActuatorCard from '../components/ActuatorCard';
import LineChartCard from '../components/LineChartCard';
import SensorCard from '../components/SensorCard';
import * as api from '../services/api';

const sanitizeChartData = (arr: any[], key: string) => {
    if (!arr || arr.length === 0) return [0, 0];
    const data = arr
        .map(item => Number(item[key]))
        .filter(val => isFinite(val));
    return data.length >= 2 ? data : [0, 0];
};

const formatTime = (date: string) => {
    if (!date) return '--:--';
    const d = new Date(date);
    return d.toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' });
};

const buildTimeLabels = (arr: any[]) => arr?.map(item => formatTime(item.createdAt)) || [];

export default function DashboardScreen() {
    const [dht, setDht] = useState([]);
    const [ldr, setLdr] = useState([]);
    const [soil, setSoil] = useState([]);
    const [now, setNow] = useState<any>({});
    const [actuator, setActuator] = useState<any>({});
    const [threshold, setThreshold] = useState<any>({});
    const [loading, setLoading] = useState(true);
    const [refreshing, setRefreshing] = useState(false);

    const fetchData = useCallback(async () => {
        try {
            const res: any = await Promise.all([
                api.getDHTLatest(), api.getLDRLatest(), api.getSoilLatest(),
                api.getDHTNow(), api.getLDRNow(), api.getSoilNow(),
                api.getLedState(), api.getServoState(), api.getPumpState(),
                api.getTempThreshold(), api.getLuxThreshold(), api.getMoistThreshold(),
            ]);

            setDht(res[0].data);
            setLdr(res[1].data);
            setSoil(res[2].data);
            setNow({ dht: res[3].data[0], ldr: res[4].data[0], soil: res[5].data[0] });
            setActuator({ led: res[6].data[0], servo: res[7].data[0], pump: res[8].data[0] });
            setThreshold({ temp: res[9].data[0], lux: res[10].data[0], moist: res[11].data[0] });
        } catch (error) {
            console.error("Failed to fetch data", error);
        } finally {
            setLoading(false);
            setRefreshing(false);
        }
    }, []);

    useEffect(() => {
        fetchData();
        
        const interval = setInterval(fetchData, 3000);
        return () => clearInterval(interval);
    }, [fetchData]);

    const onRefresh = () => {
        setRefreshing(true);
        fetchData();
    };

    if (loading) {
        return (
            <View style={styles.loaderContainer}>
                <ActivityIndicator size="large" color="#10b981" />
                <Text style={styles.loaderText}>Memuat Data Smart Farm...</Text>
            </View>
        );
    }

    return (
        <SafeAreaView style={styles.container}>
            <StatusBar barStyle="dark-content" backgroundColor="#f8fafc" />
            <ScrollView
                contentContainerStyle={styles.scrollContent}
                refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} tintColor="#10b981" />}
            >
                <View style={styles.header}>
                    <Text style={styles.greeting}>Halo, Petani Modern! 👋</Text>
                    <Text style={styles.subtitle}>Pantau kondisi kebun Anda secara real-time.</Text>
                </View>

                <Text style={styles.sectionTitle}>Kondisi Saat Ini</Text>
                <View style={styles.grid}>
                    <SensorCard title="Suhu" value={now.dht?.temperature} unit="°C" time={now.dht?.createdAt} icon="thermometer" color="#ef4444" />
                    <SensorCard title="Kelembapan" value={now.dht?.humidity} unit="%" time={now.dht?.createdAt} icon="droplet" color="#3b82f6" />
                    <SensorCard title="Cahaya" value={now.ldr?.lux} unit="lx" time={now.ldr?.createdAt} icon="sun" color="#f59e0b" />
                    <SensorCard title="Tanah" value={now.soil?.moisture} unit="%" time={now.soil?.createdAt} icon="layers" color="#10b981" />
                </View>

                <Text style={styles.sectionTitle}>Kontrol Perangkat</Text>
                <View style={styles.actuatorGrid}>
                    <ActuatorCard title="Ventilasi" state={actuator.servo?.state} threshold={threshold.temp?.value} icon="wind" />
                    <ActuatorCard title="Lampu Grow" state={actuator.led?.state} threshold={threshold.lux?.value} icon="lightbulb" />
                    <ActuatorCard title="Pompa Air" state={actuator.pump?.state} threshold={threshold.moist?.value} icon="activity" />
                </View>

                <Text style={styles.sectionTitle}>Analitik (Tren Terakhir)</Text>
                <View style={styles.chartWrapper}>
                    <LineChartCard title="Tren Suhu (°C)" data={sanitizeChartData(dht, 'temperature')} labels={buildTimeLabels(dht)} color="#ef4444" />
                </View>
                <View style={styles.chartWrapper}>
                    <LineChartCard title="Tren Kelembapan (%)" data={sanitizeChartData(dht, 'humidity')} labels={buildTimeLabels(dht)} color="#3b82f6" />
                </View>
                <View style={styles.chartWrapper}>
                    <LineChartCard title="Intensitas Cahaya" data={sanitizeChartData(ldr, 'lux')} labels={buildTimeLabels(ldr)} color="#f59e0b" />
                </View>
                <View style={styles.chartWrapper}>
                    <LineChartCard title="Kelembapan Tanah" data={sanitizeChartData(soil, 'moisture')} labels={buildTimeLabels(soil)} color="#10b981" />
                </View>
            </ScrollView>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#f8fafc',
    },
    loaderContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: '#f8fafc',
    },
    loaderText: {
        marginTop: 12,
        color: '#64748b',
        fontSize: 16,
    },
    scrollContent: {
        padding: 20,
    },
    header: {
        marginBottom: 24,
    },
    greeting: {
        fontSize: 24,
        fontWeight: '800',
        color: '#1e293b',
    },
    subtitle: {
        fontSize: 14,
        color: '#64748b',
        marginTop: 4,
    },
    sectionTitle: {
        fontSize: 18,
        fontWeight: '700',
        color: '#334155',
        marginTop: 24,
        marginBottom: 16,
    },
    grid: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        justifyContent: 'space-between',
        marginHorizontal: -8, // Offset padding untuk item dalam grid
    },
    actuatorGrid: {
        gap: 12,
    },
    chartWrapper: {
        backgroundColor: '#ffffff',
        borderRadius: 20,
        padding: 12,
        marginBottom: 16,
        // Shadow untuk iOS
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.05,
        shadowRadius: 10,
        // Elevation untuk Android
        elevation: 3,
    },
});
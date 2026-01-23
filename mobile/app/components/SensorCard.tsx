import { Text, View, StyleSheet } from 'react-native';
import { timeAgo } from '../../utils/timeAgo';

export default function SensorCard({ title, value, unit, time }: any) {
    return (
        <View style={styles.card}>
            <Text style={styles.title}>{title}</Text>
            <View style={styles.valueContainer}>
                <Text style={styles.value}>{value ?? '--'}</Text>
                <Text style={styles.unit}>{unit}</Text>
            </View>
            <Text style={styles.time}>{timeAgo(time)}</Text>
        </View>
    );
}

const styles = StyleSheet.create({
    card: {
        backgroundColor: '#fff',
        padding: 16,
        borderRadius: 16,
        marginBottom: 12,
        width: '48%', // Untuk tampilan 2 kolom
        elevation: 2, // Shadow Android
        shadowColor: '#000', // Shadow iOS
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
    },
    title: { color: '#64748b', fontSize: 12, fontWeight: '600', textTransform: 'uppercase' },
    valueContainer: { flexDirection: 'row', alignItems: 'baseline', marginVertical: 4 },
    value: { fontSize: 24, fontWeight: 'bold', color: '#1e293b' },
    unit: { fontSize: 14, marginLeft: 4, color: '#94a3b8' },
    time: { fontSize: 10, color: '#94a3b8' }
});
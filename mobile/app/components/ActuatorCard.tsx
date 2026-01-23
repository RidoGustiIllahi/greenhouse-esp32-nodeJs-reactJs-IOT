import { StyleSheet, Text, View } from 'react-native';

export default function ActuatorCard({ title, state, threshold, time }: any) {
    const isActive = state === 'on' || state === 1;

    return (
        <View style={styles.card}>
            <View>
                <Text style={styles.title}>{title}</Text>
                <Text style={styles.threshold}>Threshold: {threshold}</Text>
            </View>
            <View style={[styles.badge, { backgroundColor: isActive ? '#dcfce7' : '#fee2e2' }]}>
                <Text style={{ color: isActive ? '#166534' : '#991b1b', fontWeight: 'bold', fontSize: 12 }}>
                    {isActive ? 'ACTIVE' : 'INACTIVE'}
                </Text>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    card: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        backgroundColor: '#fff',
        padding: 16,
        borderRadius: 12,
        marginBottom: 8,
        borderLeftWidth: 4,
        borderLeftColor: '#3b82f6'
    },
    title: { fontWeight: 'bold', color: '#1e293b', fontSize: 16 },
    threshold: { fontSize: 12, color: '#64748b' },
    badge: { paddingHorizontal: 10, paddingVertical: 4, borderRadius: 20 }
});
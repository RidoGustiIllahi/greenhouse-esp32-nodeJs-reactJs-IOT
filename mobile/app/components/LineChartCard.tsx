import { Dimensions, Text, View } from 'react-native';
import { LineChart } from 'react-native-chart-kit';


export default function LineChartCard({ title, data, labels }: any) {
    if (!data || data.length < 2) return null;

    return (
        <View style={{ marginVertical: 12 }}>
            <Text style={{ fontWeight: 'bold', marginBottom: 8 }}>{title}</Text>
            <LineChart
                data={{
                    labels,
                    datasets: [{ data }],
                }}
                width={Dimensions.get('window').width - 32}
                height={220}
                fromZero
                chartConfig={{
                    backgroundColor: '#fff',
                    backgroundGradientFrom: '#fff',
                    backgroundGradientTo: '#fff',
                    decimalPlaces: 1,
                    color: () => `rgba(34,128,176,1)`,
                }}
                bezier
            />
        </View>
    );
}

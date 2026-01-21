import { View, Text, useWindowDimensions } from "react-native";
import { LineChart } from "react-native-chart-kit";

export default function WeightChart({ data }: any) {
  const { width } = useWindowDimensions();
  const chartWidth = width - 32;

  if (!data || data.length < 2) {
    return <Text>Not enough data to show chart</Text>;
  }

  const labels = data.map((w: any, index: number) => {
    if (index % 2 !== 0) return "";
    const d = new Date(w.createdAt.seconds * 1000);
    return `${d.getDate()}/${d.getMonth() + 1}`;
  });

  return (
    <View style={{ marginTop: 20 }}>
      <Text style={{ fontWeight: "bold", marginBottom: 10 }}>
        📈 Weight Progress
      </Text>

      <LineChart
        data={{
          labels,
          datasets: [{ data: data.map((w: any) => w.weight) }],
        }}
        width={chartWidth}
        height={220}
        yAxisSuffix="kg"
        withDots
        withShadow={false}
        withInnerLines={false}
        withOuterLines={false}
        chartConfig={{
          backgroundColor: "#fff",
          backgroundGradientFrom: "#fff",
          backgroundGradientTo: "#fff",
          decimalPlaces: 1,
          color: () => "#4CAF50",
          labelColor: () => "#666",
          propsForDots: {
            r: "4",
            strokeWidth: "2",
            stroke: "#4CAF50",
          },
        }}
        style={{
          borderRadius: 12,
        }}
      />
    </View>
  );
}

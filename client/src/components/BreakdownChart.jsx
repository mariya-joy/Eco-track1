import React from "react";
import { ResponsivePie } from "@nivo/pie";
import { ResponsiveBar } from "@nivo/bar";
import { Box, useTheme } from "@mui/material";

/**
 * Props:
 * - categories: object {transport: x, electricity: y, ...} for monthly breakdown (pie)
 * - dailyData: array [{day: 1, total: 5.5}, {day: 2, total: 4.8}...] for daily totals (bar)
 * - chartType: "pie" | "bar"
 */
const BreakdownChart = ({
  categories = {}, // fallback to empty object
  dailyData = [],  // fallback to empty array
  chartType = "pie",
  isDashboard = false,
  beSmall = false,
}) => {
  const theme = useTheme();

  // Pie data from categories (safe parse numbers)
  const pieData = Object.entries(categories).map(([category, value], i) => ({
    id: category,
    label: category,
    value: Number(value) || 0, // ensure numeric
    color: theme.palette.secondary?.[i % (theme.palette.secondary?.length || 1)] || theme.palette.primary.main,
  }));

  // Bar data from dailyData (safe access)
  const barData = Array.isArray(dailyData)
    ? dailyData.map((entry) => ({
        day: entry?.day ? entry.day.toString() : "",
        total: Number(entry?.total) || 0,
      }))
    : [];

  return (
    <Box
      height={beSmall ? "150px" : "400px"}
      width="100%"
      minHeight={isDashboard ? "325px" : undefined}
      minWidth={isDashboard ? "325px" : undefined}
      position="relative"
    >
      {/* PIE CHART */}
      {chartType === "pie" && pieData.length > 0 && (
        <ResponsivePie
          data={pieData}
          theme={{
            axis: {
              domain: { line: { stroke: theme.palette.secondary[200] } },
              legend: { text: { fill: theme.palette.secondary[200] } },
              ticks: {
                line: { stroke: theme.palette.secondary[200], strokeWidth: 1 },
                text: { fill: theme.palette.secondary[200] },
              },
            },
            legends: { text: { fill: theme.palette.secondary[200] } },
            tooltip: { container: { color: theme.palette.primary.main } },
          }}
          margin={
            isDashboard
              ? { top: 40, right: 80, bottom: 100, left: 50 }
              : { top: 40, right: 80, bottom: 80, left: 80 }
          }
          sortByValue
          innerRadius={0.45}
          activeOuterRadiusOffset={8}
          enableArcLinkLabels={!isDashboard}
          borderWidth={1}
          borderColor={{ from: "color", modifiers: [["darker", 0.2]] }}
          arcLabelsSkipAngle={10}
          arcLabelsTextColor={{ from: "color", modifiers: [["darker", 2]] }}
          legends={[
            {
              anchor: "bottom",
              direction: "row",
              translateY: isDashboard ? 50 : 56,
              itemWidth: 85,
              itemHeight: 18,
              itemTextColor: "#999",
              symbolSize: 18,
              symbolShape: "circle",
              effects: [
                {
                  on: "hover",
                  style: { itemTextColor: theme.palette.primary[500] },
                },
              ],
            },
          ]}
        />
      )}

      {/* BAR CHART */}
      {chartType === "bar" && barData.length > 0 && (
        <ResponsiveBar
          data={barData}
          keys={["total"]}
          indexBy="day"
          margin={{ top: 20, right: 30, bottom: 50, left: 60 }}
          padding={0.3}
          colors={{ scheme: "nivo" }}
          axisBottom={{
            tickSize: 5,
            tickPadding: 5,
            legend: "Day",
            legendPosition: "middle",
            legendOffset: 32,
          }}
          axisLeft={{
            tickSize: 5,
            tickPadding: 5,
            legend: "KGs CO₂",
            legendPosition: "middle",
            legendOffset: -40,
          }}
          theme={{
            axis: {
              ticks: { text: { fill: theme.palette.secondary[200] } },
              legend: { text: { fill: theme.palette.secondary[200] } },
            },
            tooltip: { container: { color: theme.palette.primary.main } },
          }}
        />
      )}
    </Box>
  );
};

export default BreakdownChart;

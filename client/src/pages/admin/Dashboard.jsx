import React from "react";
import { useGetAdminStatsQuery, useGetAllUsersQuery } from "state/api";
import {
  Box,
  Grid,
  Card,
  CardContent,
  Typography,
  Skeleton,
  Alert,
  useTheme,
  CircularProgress,
} from "@mui/material";
import { PieChart, Pie, Cell, Tooltip, Legend, ResponsiveContainer } from "recharts";

const COLORS = [
  "#0088FE", "#00C49F", "#FFBB28", "#FF8042", "#AA336A",
  "#BB4455", "#CC5566", "#DD6677", "#EE7788", "#FF8899"
];

const StatCard = ({ title, value, color, loading }) => {
  return (
    <Card
      sx={{
        p: 3,
        textAlign: "center",
        backgroundColor: color,
        color: "white",
        borderRadius: 3,
        boxShadow: 4,
      }}
    >
      <CardContent>
        <Typography variant="h6" gutterBottom>
          {title}
        </Typography>
        {loading ? (
          <Skeleton
            variant="text"
            width={80}
            height={40}
            sx={{ bgcolor: "rgba(255,255,255,0.5)", mx: "auto" }}
          />
        ) : (
          <Typography variant="h3" fontWeight="bold">
            {value}
          </Typography>
        )}
      </CardContent>
    </Card>
  );
};

const Dashboard = () => {
  const theme = useTheme();
  const { data: stats, isLoading, error } = useGetAdminStatsQuery();
  const { data: usersData, isLoading: usersLoading } = useGetAllUsersQuery();

  const users = usersData?.data || [];

  // Prepare pie chart data
  const chartData = users
    .map(user => {
      const totalCarbon = user.carbonFootprint?.reduce((acc, entry) => {
        const entrySum = Object.values(entry.categories || {}).reduce(
          (a, b) => a + b,
          0
        );
        return acc + entrySum;
      }, 0);
      return { name: `${user.fname} ${user.lname}`, value: totalCarbon || 0 };
    })
    .filter(u => u.value > 0);

  return (
    <Box>
      <Typography variant="h4" mb={3} fontWeight="bold">
        Admin Dashboard
      </Typography>

      {error && (
        <Alert severity="error" sx={{ mb: 3 }}>
          Error fetching stats: {error?.data?.message || error?.error}
        </Alert>
      )}

      <Grid container spacing={3}>
        <Grid item xs={12} md={4}>
          <StatCard
            title="Total Users"
            value={stats?.users ?? 0}
            loading={isLoading}
            color={theme.palette.success.main}
          />
        </Grid>

        <Grid item xs={12} md={4}>
          <StatCard
            title="Total EcoTips"
            value={stats?.ecoTips ?? 0}
            loading={isLoading}
            color={theme.palette.primary.main}
          />
        </Grid>

        <Grid item xs={12} md={4}>
          <StatCard
            title="Total WHO Standards"
            value={stats?.whoStandards ?? 0}
            loading={isLoading}
            color={theme.palette.warning.main}
          />
        </Grid>
      </Grid>

      {/* Carbon Footprint Pie Chart */}
      <Box mt={5}>
        <Typography variant="h5" mb={3} fontWeight="bold">
          Users Carbon Footprint Distribution
        </Typography>
        {usersLoading ? (
          <Box textAlign="center" mt={5}>
            <CircularProgress />
          </Box>
        ) : chartData.length === 0 ? (
          <Typography>No carbon data available.</Typography>
        ) : (
          <ResponsiveContainer width="100%" height={400}>
            <PieChart>
              <Pie
                data={chartData}
                dataKey="value"
                nameKey="name"
                cx="50%"
                cy="50%"
                outerRadius={150}
                fill="#8884d8"
                label
              >
                {chartData.map((entry, index) => (
                  <Cell
                    key={`cell-${index}`}
                    fill={COLORS[index % COLORS.length]}
                  />
                ))}
              </Pie>
              <Tooltip formatter={(value) => `${value.toFixed(2)} kg`} />
              <Legend verticalAlign="bottom" height={36} />
            </PieChart>
          </ResponsiveContainer>
        )}
      </Box>
    </Box>
  );
};

export default Dashboard;

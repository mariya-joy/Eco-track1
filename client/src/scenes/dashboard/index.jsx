import React from "react";
import Header from "components/Header";
import { Co2 } from "@mui/icons-material";
import {
  Box,
  Typography,
  useTheme,
  useMediaQuery,
} from "@mui/material";
import BreakdownChart from "components/BreakdownChart";
import OverviewChart from "components/OverviewChart";
import { useGetCarbonStatsQuery, useGetOneTipQuery } from "state/api";
import OverviewBox from "components/OverviewBox";
import WeatherInfo from "components/WeatherInfo";
import NewsFeedDashboard from "components/NewsFeedsDashboard";

const Dashboard = () => {
  const theme = useTheme();
  const isNonMediumScreens = useMediaQuery("(min-width: 1200px)");
  const currentDate = new Date();
  const currentMonth = currentDate.getMonth() + 1;
  const currentYear = currentDate.getFullYear();

  const { data } = useGetCarbonStatsQuery({
    year: currentYear,
    month: currentMonth,
  });
  const { data: tip } = useGetOneTipQuery();

  return (
    <Box m="1.5rem 2.5rem">
      <Header
        title="DASHBOARD"
        subtitle="See how well are you doing in saving the environment..."
      />

      <Box
        mt="20px"
        display="grid"
        gridTemplateColumns="repeat(12, 1fr)"
        gridAutoRows="auto"
        gap="20px"
        sx={{
          "& > div": { gridColumn: isNonMediumScreens ? undefined : "span 12" },
        }}
      >
           {/* Row 1+2: Dashboard Image */}
        <Box
          gridColumn="span 6"
          gridRow="span 2"
          backgroundColor={theme.palette.background.alt}
          borderRadius="0.55rem"
          display="flex"
          justifyContent="center"
          alignItems="center"
          p={2}
        >
          <Box
            component="img"
            src="/dashboard.png"
            alt="Love Earth"
            sx={{
              height: "100%",
              width: "auto",
              objectFit: "contain",
            }}
          />
        </Box>

        {/* Row 1+2: Weather Box */}
        <Box
          gridColumn="span 6"
          gridRow="span 2"
          backgroundColor={theme.palette.background.alt}
          borderRadius="0.55rem"
          display="flex"
          justifyContent="center"
          alignItems="center"
          p={2}
        >
          <WeatherInfo className="weather-text" />
        </Box>

  

        {/* Row 3+4: OverviewBox */}
        <Box
          gridColumn="span 6"
          gridRow="span 2"
          backgroundColor={theme.palette.background.alt}
          borderRadius="0.55rem"
          p="1.5rem"
          display="flex"
          justifyContent="center"
          alignItems="center"
          sx={{ minHeight: 250 }}
        >
          <OverviewBox
            title="Carbon Footprint (KGs CO2)"
            value={data?.monthlyTotal || 0}
            transport={data?.categories?.transport || 0}
            electricity={data?.categories?.electricity || 0}
            others={data?.categories?.others || 0}
            icon={<Co2 sx={{ color: theme.palette.secondary[300], fontSize: "26px" }} />}
            rowSpan={2}
            colSpan={6}
          />
        </Box>

        {/* Row 3+4: Breakdown Chart */}
        {data?.categories && (
          <Box
            gridColumn="span 6"
            gridRow="span 2"
            backgroundColor={theme.palette.background.alt}
            borderRadius="0.55rem"
            p="1.5rem"
            display="flex"
            flexDirection="column"
            justifyContent="center"
            sx={{ minHeight: 250 }}
          >
            <Typography
              variant="h3"
              sx={{ color: theme.palette.secondary[100], fontWeight: "bold" }}
              mb={2}
            >
              Your CO<sub>2</sub> Emissions This Month
            </Typography>
            <BreakdownChart
              categories={{
                transport: data.categories.transport || 0,
                electricity: data.categories.electricity || 0,
                others: data.categories.others || 0,
              }}
              isDashboard={true}
            />
          </Box>
        )}

        {/* Row 5: Full width OverviewChart */}
        <Box
          gridColumn="span 12"
          backgroundColor={theme.palette.background.alt}
          borderRadius="0.55rem"
          p="1.5rem"
          display="flex"
          flexDirection="column"
          justifyContent="center"
          sx={{ height: 400 }}
        >
          <Typography variant="h3" fontWeight="bold" mb={2}>
            Previous 12 Months CO<sub>2</sub> Emissions
          </Typography>
          <OverviewChart isDashboard={false} style={{ height: "100%" }} />
        </Box>

        {/* Row 6: Full width News Feed */}
        <Box
          gridColumn="span 12"
          backgroundColor={theme.palette.background.alt}
          borderRadius="0.55rem"
          p="1rem"
        >
          <NewsFeedDashboard />
        </Box>
      </Box>
    </Box>
  );
};

export default Dashboard;

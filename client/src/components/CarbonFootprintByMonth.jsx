import React, { useState } from "react";
import {
  Box,
  Typography,
  TextField,
  Grid,
  CircularProgress,
  useTheme,
} from "@mui/material";
import { useGetCarbonStatsQuery } from "state/api";
import BreakdownChart from "./BreakdownChart";

const CarbonFootprintByMonth = () => {
  const theme = useTheme();
  const [year, setYear] = useState(new Date().getFullYear());
  const [month, setMonth] = useState(new Date().getMonth() + 1); // 1-based month

  const { data, isLoading, isError } = useGetCarbonStatsQuery({ year, month });

  const handleYearChange = (event) => setYear(event.target.value);
  const handleMonthChange = (event) => setMonth(event.target.value);

  return (
    <Box
      gridColumn="span 8"
      gridRow="span 3"
      backgroundColor={theme.palette.background.alt}
      p="1.5rem"
      borderRadius="0.55rem"
    >
      <Typography
        variant="h3"
        color="textPrimary"
        mt={0}
        mb={2}
        sx={{ fontWeight: "bold" }}
      >
        Daily + Monthly Carbon Footprint for {month}/{year}
      </Typography>

      <Box mt={3}>
        <Grid container spacing={2} alignItems="center">
          <Grid item xs={6} md={3}>
            <TextField
              label="Year"
              variant="outlined"
              type="number"
              value={year}
              onChange={handleYearChange}
              fullWidth
            />
          </Grid>
          <Grid item xs={6} md={3}>
            <TextField
              label="Month"
              variant="outlined"
              type="number"
              value={month}
              onChange={handleMonthChange}
              fullWidth
            />
          </Grid>
        </Grid>
      </Box>

      <Box mt={3}>
        {isLoading && <CircularProgress />}
        {isError && (
          <Typography variant="body1" color="error">
            Error fetching data. Please try again.
          </Typography>
        )}

        {data && (
          <>
            {/* monthly total */}
            <Typography
              variant="h1"
              sx={{
                fontWeight: "bold",
                fontSize: 45,
                color: data.isGood ? "green" : "red",
              }}
            >
              {parseInt(data.monthlyTotal)} KGs CO<sub>2</sub>
            </Typography>

            {/* Daily list */}
            <ul>
              {data.daily.map((entry) => (
                <li key={entry.day}>
                  Day {entry.day}: {entry.total.toFixed(2)} KGs CO<sub>2</sub>
                </li>
              ))}
            </ul>

            <Box
              display="flex"
              justifyContent="space-between"
              flexDirection="column"
            >
              {/* Pass daily data to chart */}
              <BreakdownChart
                dailyData={data.daily}
                monthlyTotal={data.monthlyTotal}
                isDashboard={true}
                beSmall={true}
              />

              <Box
                display="flex"
                flexDirection="column"
                justifyContent="center"
                paddingTop={4}
              >
                <Typography
                  variant="h2"
                  sx={{
                    fontWeight: "bold",
                    color: data.isGood ? "green" : "red",
                  }}
                >
                  {parseInt(data.percentageIncDec)}%{" "}
                  {data.isGood ? `LESS` : `MORE`}
                </Typography>
                <Typography
                  variant="h3"
                  sx={{ marginLeft: 2, fontWeight: "bold" }}
                >
                  than the standard values ({data.totalStandardValues} KGs) for a
                  person.
                </Typography>
              </Box>
            </Box>
          </>
        )}
      </Box>
    </Box>
  );
};

export default CarbonFootprintByMonth;

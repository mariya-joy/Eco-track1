import React, { useEffect, useState } from "react";
import {
  Box,
  Card,
  CardContent,
  Typography,
  Button,
  LinearProgress,
  useTheme,
} from "@mui/material";
import { Refresh } from "@mui/icons-material";
import Header from "components/Header";
import FlexBetween from "components/FlexBetween";
import { useGetRandomWhoStandardsQuery } from "state/api";

const WHOstandards = () => {
  const theme = useTheme();
  const [refresh, setRefresh] = useState(false);

  // Fetch one random WHO standard from API
  const { data: apiData, isLoading, refetch } = useGetRandomWhoStandardsQuery();

  useEffect(() => {
    if (refresh) {
      refetch();
      setRefresh(false);
    }
  }, [refresh, refetch]);

  const handleClick = () => setRefresh(true);

  const standard = apiData?.data?.[0] || null; // assuming API returns array

  return (
    <Box m="2rem">
      {/* Header and Refresh button */}
      <Box display="flex" justifyContent="space-between" alignItems="center" mb="2rem">
        <Header
          title="WHO Standard"
          subtitle="Stay informed about global health standards. Hit refresh to view another one!"
        />
        <Button variant="contained" onClick={handleClick}>
          <FlexBetween>
            <Refresh fontSize="large" />
            <Box width={6} />
            <Typography>Refresh</Typography>
          </FlexBetween>
        </Button>
      </Box>

      {/* Display one WHO Standard */}
      {isLoading || !standard ? (
        <Box sx={{ width: "60%", margin: "2rem auto" }}>
          <Typography color={theme.palette.secondary[500]}>LOADING...</Typography>
          <LinearProgress />
        </Box>
      ) : (
        <Box display="flex" justifyContent="center" mt="2rem">
          <Card
            sx={{
              width: { xs: "90%", sm: "60%", md: "50%" },
              backgroundColor: theme.palette.background.default,
              borderRadius: "1.5rem",
              boxShadow: 6,
              p: 4,
              textAlign: "center",
              color: theme.palette.text.primary,
            }}
          >
            <CardContent>
              <Typography sx={{ fontSize: 16, color: theme.palette.primary.main, mb: 1 }}>
                {standard.type}
              </Typography>
              <Typography variant="h4" gutterBottom>
                {standard.title}
              </Typography>
              <Typography variant="h6">{standard.content}</Typography>
            </CardContent>
          </Card>
        </Box>
      )}
    </Box>
  );
};

export default WHOstandards;

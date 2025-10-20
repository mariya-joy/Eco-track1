import React, { useEffect, useState } from "react";
import { Box, Card, CardContent, Typography, Button, useTheme, LinearProgress } from "@mui/material";
import Header from "components/Header";
import FlexBetween from "components/FlexBetween";
import { Refresh } from "@mui/icons-material";
import { useGetOneTipQuery } from "state/api.js";

const EcofriendlyTips = () => {
  const theme = useTheme();
  const [refresh, setRefresh] = useState(false);

  const { data: apiData, isLoading, refetch } = useGetOneTipQuery();

  useEffect(() => {
    if (refresh) {
      refetch();
      setRefresh(false);
    }
  }, [refresh, refetch]);

  const handleClick = () => setRefresh(true);

  const tip = apiData?.data || null;

  return (
    <Box m="2rem">
      {/* Header and Refresh button */}
      <Box display="flex" justifyContent="space-between" alignItems="center" mb="2rem">
        <Header
          title="Ecofriendly Tip"
          subtitle="Discover a fun eco-hack to save the planet! Hit refresh for a new tip."
        />
        <Button variant="contained" onClick={handleClick}>
          <FlexBetween>
            <Refresh fontSize="large" />
            <Box width={6} />
            <Typography>Refresh</Typography>
          </FlexBetween>
        </Button>
      </Box>

      {/* Tip card */}
      {isLoading || !tip ? (
        <Box sx={{ width: "60%", margin: "2rem auto" }}>
          <Typography color={theme.palette.secondary[500]}>LOADING...</Typography>
          <LinearProgress />
        </Box>
      ) : (
        <Box display="flex" justifyContent="center" mt="2rem">
          <Card
            sx={{
              width: { xs: "90%", sm: "60%", md: "50%" },
              backgroundColor: theme.palette.background.default, // lighter background for readability
              borderRadius: "1.5rem",
              boxShadow: 6,
              p: 4,
              textAlign: "center",
              color: theme.palette.text.primary, // ensures text is visible
            }}
          >
            <CardContent>
              <Typography sx={{ fontSize: 16, color: theme.palette.primary.main, mb: 1 }}>
                {tip.type}
              </Typography>
              <Typography variant="h4" gutterBottom>
                {tip.title}
              </Typography>
              <Typography variant="h6">
                {tip.content}
              </Typography>
            </CardContent>
          </Card>
        </Box>
      )}
    </Box>
  );
};

export default EcofriendlyTips;

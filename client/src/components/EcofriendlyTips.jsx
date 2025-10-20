import React, { useEffect, useState } from "react";
import {
  Box,
  Card,
  CardActions,
  CardContent,
  Collapse,
  Button,
  Typography,
  useTheme,
  useMediaQuery,
  LinearProgress,
} from "@mui/material";
import Header from "components/Header";
import FlexBetween from "components/FlexBetween";
import { Refresh } from "@mui/icons-material";
import { useGetOneTipQuery } from "state/api.js";

const StdCard = ({ _id, title, content, type }) => {
  const theme = useTheme();
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <Card
      sx={{
        backgroundColor: theme.palette.background.alt,
        borderRadius: "0.55rem",
      }}
    >
      <CardContent>
        <Typography sx={{ fontSize: 14 }} color={theme.palette.secondary[700]} gutterBottom>
          {type}
        </Typography>
        <Typography variant="h3">{title}</Typography>
        <Box height={10} />
        <Typography variant="h5" sx={{ color: theme.palette.primary[100] }}>
          {content}
        </Typography>
      </CardContent>

      <CardActions>
        <Button size="small" onClick={() => setIsExpanded(!isExpanded)}>
          See More
        </Button>
      </CardActions>

      <Collapse in={isExpanded} timeout="auto" unmountOnExit>
        <CardContent>
          <Typography>ID: {_id}</Typography>
          <Typography>More Coming Soon!</Typography>
        </CardContent>
      </Collapse>
    </Card>
  );
};

const EcofriendlyTips = () => {
  const theme = useTheme();
  const isNonMobile = useMediaQuery("(min-width: 1000px)");
  const [refresh, setRefresh] = useState(false);

  // Fetch one tip at a time
  const { data: tipData, isLoading, refetch } = useGetOneTipQuery();

  // Refresh logic
  useEffect(() => {
    if (refresh) {
      refetch();
      setRefresh(false);
    }
  }, [refresh, refetch]);

  const handleClick = () => setRefresh(true);

  return (
    <Box m="1.5rem 2.5rem">
      <Box display="flex" justifyContent="space-between" alignItems="center">
        <Header
          title="Ecofriendly Tip (Hit Refresh!)"
          subtitle="Green is the New Cool: Discover Fun Eco-Hacks to Save the Planet! Refresh to see a new one."
        />
        <Button variant="contained" onClick={handleClick}>
          <FlexBetween>
            <Refresh fontSize="large" />
            <Box width={6} />
            <Typography>Refresh</Typography>
          </FlexBetween>
        </Button>
      </Box>

      {isLoading ? (
        <Box sx={{ width: "60%", margin: "2rem 0" }}>
          <Typography color={theme.palette.secondary[500]}>LOADING...</Typography>
          <LinearProgress />
        </Box>
      ) : (
        tipData && (
          <Box
            mt="20px"
            display="grid"
            gridTemplateColumns="repeat(4, minmax(0, 1fr))"
            rowGap="20px"
            columnGap="1.33%"
            sx={{ "& > div": { gridColumn: isNonMobile ? undefined : "span 4" } }}
          >
            <StdCard {...tipData.data[0]} />
          </Box>
        )
      )}
    </Box>
  );
};

export default EcofriendlyTips;

import React, { useEffect, useState } from "react";
import {
  Box,
  Typography,
  Paper,
  CircularProgress,
  Grid,
  Card,
  CardContent,
  useTheme,
} from "@mui/material";
import EmojiEventsIcon from "@mui/icons-material/EmojiEvents";
import axios from "axios";

const MyBadges = () => {
  const [badges, setBadges] = useState([]);
  const [loading, setLoading] = useState(true);
  const theme = useTheme();

  useEffect(() => {
    const fetchBadges = async () => {
      try {
        const token = JSON.parse(localStorage.getItem("userInfoEcoTrack"))?.token;
        const res = await axios.get(
          "http://localhost:3011/api/user/badges/my-badges",
          {
            headers: { Authorization: `Bearer ${token}` },
          }
        );
        setBadges(res.data.badges || []);
      } catch (err) {
        console.error("Error fetching badges:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchBadges();
  }, []);

  if (loading)
    return (
      <Box display="flex" justifyContent="center" mt={5}>
        <CircularProgress />
      </Box>
    );

  if (badges.length === 0)
    return (
      <Box textAlign="center" mt={5}>
        <Typography variant="h5" fontWeight="bold" color="text.secondary">
          🌱 No badges earned yet!
        </Typography>
        <Typography variant="body1" mt={1}>
          Start tracking your footprint, stay consistent, and earn badges for your
          eco-friendly actions!
        </Typography>
      </Box>
    );

  return (
    <Box>
      <Typography
        variant="h4"
        mb={2}
        fontWeight="bold"
        textAlign="center"
        sx={{
          color: theme.palette.mode === "dark" ? "#a5d6a7" : "#2e7d32",
        }}
      >
        🏆 My Eco Badges
      </Typography>

      <Typography
        variant="subtitle1"
        textAlign="center"
        mb={4}
        sx={{ color: theme.palette.text.secondary }}
      >
        Great job! You've earned {badges.length}{" "}
        {badges.length > 1 ? "badges" : "badge"} so far.  
        Keep going — every step counts toward a greener planet 🌍
      </Typography>

      <Grid container spacing={3} justifyContent="center">
        {badges.map((b) => (
          <Grid item xs={12} sm={6} md={4} key={b._id}>
            <Card
              sx={{
                textAlign: "center",
                p: 2,
                boxShadow: 4,
                borderRadius: 3,
                background:
                  theme.palette.mode === "dark"
                    ? "linear-gradient(135deg, #388e3c, #2e7d32)" // lighter gradient
                    : "linear-gradient(135deg, #e8f5e9, #c8e6c9)",
                color:
                  theme.palette.mode === "dark"
                    ? theme.palette.common.white
                    : theme.palette.text.primary,
                transition: "transform 0.25s ease-in-out, box-shadow 0.25s",
                "&:hover": {
                  transform: "translateY(-5px)",
                  boxShadow: theme.shadows[6],
                },
              }}
            >
              <CardContent>
                <Box
                  sx={{
                    display: "flex",
                    justifyContent: "center",
                    alignItems: "center",
                    mb: 1.5,
                  }}
                >
                  <img
                    src={b.icon}
                    alt={b.title}
                    width={80}
                    height={80}
                    style={{
                      borderRadius: "50%",
                      backgroundColor:
                        theme.palette.mode === "dark" ? "#f1f8e9" : "#ffffff",
                      padding: "8px",
                      boxShadow: "0px 2px 6px rgba(0,0,0,0.15)",
                    }}
                  />
                </Box>

                <Typography
                  variant="h6"
                  fontWeight="bold"
                  gutterBottom
                  sx={{
                    color:
                      theme.palette.mode === "dark"
                        ? "#dcedc8"
                        : "#1b5e20",
                    textShadow:
                      theme.palette.mode === "dark"
                        ? "0 0 4px rgba(0,0,0,0.5)"
                        : "0 0 3px rgba(255,255,255,0.6)",
                  }}
                >
                  {b.title}
                </Typography>

                {b.description && (
                  <Typography
                    variant="body2"
                    sx={{
                      color:
                        theme.palette.mode === "dark"
                          ? "#e8f5e9"
                          : theme.palette.text.secondary,
                    }}
                  >
                    {b.description}
                  </Typography>
                )}
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>

      <Paper
        elevation={0}
        sx={{
          mt: 5,
          p: 3,
          borderRadius: 3,
          backgroundColor:
            theme.palette.mode === "dark" ? "#2e7d32" : "#e8f5e9",
          textAlign: "center",
        }}
      >
        <EmojiEventsIcon
          sx={{
            fontSize: 40,
            color: theme.palette.mode === "dark" ? "#c8e6c9" : "#4caf50",
          }}
        />
        <Typography
          variant="h6"
          mt={1}
          sx={{
            color: theme.palette.mode === "dark" ? "#c8e6c9" : "#2e7d32",
          }}
        >
          Keep going, Eco Champion! 🌿
        </Typography>
        <Typography variant="body2" color="text.secondary">
          Earn more badges by reducing your carbon footprint and exploring sustainable tips.
        </Typography>
      </Paper>
    </Box>
  );
};

export default MyBadges;

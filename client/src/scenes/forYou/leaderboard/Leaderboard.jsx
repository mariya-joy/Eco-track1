import React, { useEffect, useState } from "react";
import { Box, Typography, Grid, Card, CardContent, CircularProgress } from "@mui/material";
import EmojiEventsIcon from "@mui/icons-material/EmojiEvents";
import axios from "axios";

const Leaderboard = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchLeaderboard = async () => {
      try {
        const token = JSON.parse(localStorage.getItem("userInfoEcoTrack"))?.token;
        const res = await axios.get("http://localhost:3011/api/leaderboard", {
          headers: { Authorization: `Bearer ${token}` },
        });
        setUsers(res.data.leaderboard || []);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchLeaderboard();
  }, []);

  if (loading)
    return <Box display="flex" justifyContent="center" mt={5}><CircularProgress /></Box>;

  if (!users.length)
    return <Typography textAlign="center" mt={5}>No users found.</Typography>;

  return (
    <Box>
      <Typography variant="h4" textAlign="center" mb={3}>
        🌱 Carbon Footprint Leaderboard
      </Typography>

      <Grid container spacing={2} justifyContent="center">
        {users.map((user, index) => (
          <Grid item xs={12} sm={6} md={4} key={user._id}>
            <Card sx={{ p: 2, textAlign: "center", boxShadow: 3, borderRadius: 2 }}>
              <CardContent>
                <EmojiEventsIcon sx={{ fontSize: 40, color: index === 0 ? "#FFD700" : "#C0C0C0" }} />
                <Typography variant="h6">{user.fname} {user.lname}</Typography>
                <Typography variant="body2" color="text.secondary">
                  Total Carbon: {user.totalCarbon.toFixed(2)} kg CO₂
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  Badges Earned: {user.earnedBadges}
                </Typography>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>
    </Box>
  );
};

export default Leaderboard;

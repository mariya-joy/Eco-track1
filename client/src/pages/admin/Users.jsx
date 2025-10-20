import React from "react";
import { useGetAllUsersQuery } from "state/api";
import {
  Box,
  Typography,
  Grid,
  Card,
  CardContent,
  Skeleton,
  Alert,
  Divider,
  Tooltip,
} from "@mui/material";

// --- Component to display each user's info ---
const UserCard = ({ user, loading }) => {
  // Helper to calculate total carbon
  const getTotalCarbon = (category) =>
    user?.carbonFootprint?.reduce(
      (sum, record) => sum + (record.categories[category] || 0),
      0
    ) || 0;

  const totalCarbon =
    getTotalCarbon("transport") +
    getTotalCarbon("electricity") +
    getTotalCarbon("others");

  return (
    <Card sx={{ mb: 2, p: 2, borderRadius: 3, boxShadow: 3 }}>
      <CardContent>
        {loading ? (
          <Skeleton variant="rectangular" height={200} />
        ) : (
          <>
            <Typography variant="h6">
              {user.fname} {user.lname}
            </Typography>
            <Typography color="text.secondary">{user.email}</Typography>
            <Typography color="text.secondary">
              Role: {user.isAdmin ? "Admin" : "User"}
            </Typography>
            <Divider sx={{ my: 1 }} />
            <Typography variant="subtitle2">Carbon Footprint (kg CO2e)</Typography>
            <Typography color="text.secondary">
              Total: {totalCarbon.toFixed(2)}
            </Typography>
            <Typography color="text.secondary">
              Transport: {getTotalCarbon("transport").toFixed(2)}
            </Typography>
            <Typography color="text.secondary">
              Electricity: {getTotalCarbon("electricity").toFixed(2)}
            </Typography>
            <Typography color="text.secondary">
              Others: {getTotalCarbon("others").toFixed(2)}
            </Typography>

            {/* Earned Badges */}
            <Divider sx={{ my: 1 }} />
            <Typography variant="subtitle2">Badges Earned</Typography>
            <Box sx={{ mt: 1, display: "flex", flexWrap: "wrap", gap: 1 }}>
              {user.earnedBadges && user.earnedBadges.length > 0 ? (
                user.earnedBadges.map((badge) => (
                  <Tooltip key={badge._id} title={badge.title} arrow>
                    <img
                      src={badge.icon || "/default-badge.png"}
                      alt={badge.title}
                      width={30}
                      style={{ borderRadius: 4 }}
                      onError={(e) => {
                        e.target.onerror = null;
                        e.target.src = "/default-badge.png";
                      }}
                    />
                  </Tooltip>
                ))
              ) : (
                <Typography color="text.secondary" sx={{ fontStyle: "italic" }}>
                  No badges earned yet
                </Typography>
              )}
            </Box>
          </>
        )}
      </CardContent>
    </Card>
  );
};

// --- Users list ---
const Users = () => {
  const { data: usersData, isLoading, error } = useGetAllUsersQuery();

  return (
    <Box>
      <Typography variant="h4" mb={3} fontWeight="bold">
        All Users
      </Typography>

      {error && (
        <Alert severity="error" sx={{ mb: 3 }}>
          Error fetching users: {error?.data?.message || error?.error}
        </Alert>
      )}

      <Grid container spacing={2}>
        {isLoading
          ? Array.from(new Array(5)).map((_, idx) => (
              <Grid item xs={12} md={4} key={idx}>
                <UserCard loading={true} />
              </Grid>
            ))
          : usersData?.data?.map((user) => (
              <Grid item xs={12} md={4} key={user._id}>
                <UserCard user={user} loading={false} />
              </Grid>
            ))}
      </Grid>
    </Box>
  );
};

export default Users;

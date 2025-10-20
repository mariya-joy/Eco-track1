import React, { useState } from "react";
import {
  Box,
  Typography,
  Paper,
  Table,
  TableHead,
  TableBody,
  TableRow,
  TableCell,
  TextField,
  Button,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  CircularProgress,
  Alert,
  Select,
  MenuItem,
} from "@mui/material";
import {
  useGetAllBadgesQuery,
  useCreateBadgeMutation,
  useUpdateBadgeMutation,
  useDeleteBadgeMutation,
  useGetAllUsersQuery,
} from "state/api";
import axios from "axios";

const BadgeManagement = () => {
  const { data, isLoading, error } = useGetAllBadgesQuery();
  const badges = data?.data || [];

  const { data: usersData } = useGetAllUsersQuery();
  const users = usersData?.data || [];

  const [createBadge] = useCreateBadgeMutation();
  const [updateBadge] = useUpdateBadgeMutation();
  const [deleteBadge] = useDeleteBadgeMutation();

  const [form, setForm] = useState({ title: "", type: "", description: "", icon: "" });
  const [editForm, setEditForm] = useState({ id: "", title: "", type: "", description: "", icon: "" });
  const [openEdit, setOpenEdit] = useState(false);
  const [filterType, setFilterType] = useState("");
  const [selectedUser, setSelectedUser] = useState({}); // track user selection per badge

  // --- Handlers ---
  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });
  const handleSubmit = async (e) => {
    e.preventDefault();
    await createBadge(form).unwrap();
    setForm({ title: "", type: "", description: "", icon: "" });
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this badge?")) return;
    await deleteBadge(id).unwrap();
  };

  const handleEditOpen = (badge) => {
    setEditForm({ ...badge });
    setOpenEdit(true);
  };

  const handleEditChange = (e) => setEditForm({ ...editForm, [e.target.name]: e.target.value });
  const handleEditSubmit = async () => {
    await updateBadge(editForm).unwrap();
    handleEditClose();
  };

  const handleEditClose = () => {
    setOpenEdit(false);
    setEditForm({ id: "", title: "", type: "", description: "", icon: "" });
  };

  // Assign badge to user
  const assignBadge = async (badgeId, userId) => {
    if (!userId) return alert("Please select a user!");
    try {
      await axios.post(
        `http://localhost:3011/api/admin/assign-badge`,
        { badgeId, userId },
        {
          headers: {
            Authorization: `Bearer ${JSON.parse(localStorage.getItem("userInfoEcoTrack"))?.token}`,
          },
        }
      );
      alert("Badge assigned successfully!");
    } catch (error) {
      console.error(error.response?.data || error);
      alert("Error assigning badge");
    }
  };

  // Remove badge from user
  const removeBadge = async (badgeId, userId) => {
    if (!userId) return alert("Please select a user!");
    try {
      await axios.post(
        `http://localhost:3011/api/admin/remove-badge`,
        { badgeId, userId },
        {
          headers: {
            Authorization: `Bearer ${JSON.parse(localStorage.getItem("userInfoEcoTrack"))?.token}`,
          },
        }
      );
      alert("Badge removed successfully!");
    } catch (error) {
      console.error(error.response?.data || error);
      alert("Error removing badge");
    }
  };

  // --- Render ---
  return (
    <Box>
      <Typography variant="h4" mb={3} fontWeight="bold">
        Badge Management
      </Typography>

      {/* Error */}
      {error && (
        <Alert severity="error" sx={{ mb: 3 }}>
          {error?.data?.message || error?.error || "Something went wrong"}
        </Alert>
      )}

      {/* Add Badge Form */}
      <Paper sx={{ p: 3, mb: 4 }}>
        <form style={{ display: "flex", gap: 16, flexWrap: "wrap" }} onSubmit={handleSubmit}>
          <TextField name="title" label="Title" value={form.title} onChange={handleChange} required />
          <TextField name="type" label="Type" value={form.type} onChange={handleChange} required />
          <TextField name="description" label="Description" value={form.description} onChange={handleChange} required />
          <TextField name="icon" label="Icon URL" value={form.icon} onChange={handleChange} />
          <Button type="submit" variant="contained">Add Badge</Button>
        </form>
      </Paper>

      {/* Filter by Type */}
      <Box mb={2}>
        <Select
          value={filterType}
          onChange={(e) => setFilterType(e.target.value)}
          displayEmpty
          sx={{ width: 200 }}
        >
          <MenuItem value=""><em>All Types</em></MenuItem>
          <MenuItem value="Engagement">Engagement</MenuItem>
          <MenuItem value="Transport">Transport</MenuItem>
          <MenuItem value="Activity">Activity</MenuItem>
          <MenuItem value="Carbon">Carbon</MenuItem>
        </Select>
      </Box>

      {/* Badges Table */}
      {isLoading ? (
        <Box textAlign="center" mt={3}><CircularProgress /></Box>
      ) : badges.length === 0 ? (
        <Typography>No badges found.</Typography>
      ) : (
        <Paper>
          <Table>
            <TableHead>
              <TableRow>
                <TableCell>Title</TableCell>
                <TableCell>Type</TableCell>
                <TableCell>Description</TableCell>
                <TableCell>Icon</TableCell>
                <TableCell>Assign / Remove User</TableCell>
                <TableCell>Actions</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {badges
                .filter((b) => !filterType || b.type === filterType)
                .map((badge) => (
                  <TableRow key={badge._id}>
                    <TableCell>{badge.title}</TableCell>
                    <TableCell>{badge.type}</TableCell>
                    <TableCell>{badge.description}</TableCell>
                    <TableCell>
                      <img
                        src={badge.icon || "/default-badge.png"}
                        alt={badge.title}
                        width={30}
                        onError={(e) => { e.target.onerror = null; e.target.src = "/default-badge.png"; }}
                      />
                    </TableCell>

                    {/* Assign/Remove Badge */}
                    <TableCell>
                      <Select
                        value={selectedUser[badge._id] || ""}
                        onChange={(e) =>
                          setSelectedUser({ ...selectedUser, [badge._id]: e.target.value })
                        }
                        displayEmpty
                        size="small"
                        fullWidth
                      >
                        <MenuItem value=""><em>Select User</em></MenuItem>
                        {users.map((user) => (
                          <MenuItem key={user._id} value={user._id}>
                            {user.fname} {user.lname}
                          </MenuItem>
                        ))}
                      </Select>
                      <Button
                        sx={{ mt: 1 }}
                        variant="contained"
                        size="small"
                        onClick={() => assignBadge(badge._id, selectedUser[badge._id])}
                      >
                        Assign
                      </Button>
                      <Button
                        sx={{ mt: 1, ml: 1 }}
                        variant="outlined"
                        color="error"
                        size="small"
                        onClick={() => removeBadge(badge._id, selectedUser[badge._id])}
                      >
                        Remove
                      </Button>
                    </TableCell>

                    {/* Edit/Delete */}
                    <TableCell>
                      <Button variant="outlined" color="primary" onClick={() => handleEditOpen(badge)}>Edit</Button>
                      <Button variant="outlined" color="error" onClick={() => handleDelete(badge._id)}>Delete</Button>
                    </TableCell>
                  </TableRow>
                ))}
            </TableBody>
          </Table>
        </Paper>
      )}

      {/* Edit Dialog */}
      <Dialog open={openEdit} onClose={handleEditClose}>
        <DialogTitle>Edit Badge</DialogTitle>
        <DialogContent>
          <TextField margin="dense" name="title" label="Title" fullWidth value={editForm.title} onChange={handleEditChange} />
          <TextField margin="dense" name="type" label="Type" fullWidth value={editForm.type} onChange={handleEditChange} />
          <TextField margin="dense" name="description" label="Description" fullWidth value={editForm.description} onChange={handleEditChange} />
          <TextField margin="dense" name="icon" label="Icon URL" fullWidth value={editForm.icon} onChange={handleEditChange} />
        </DialogContent>
        <DialogActions>
          <Button onClick={handleEditClose}>Cancel</Button>
          <Button onClick={handleEditSubmit} variant="contained">Update</Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default BadgeManagement;

import React, { useState } from "react";
import {
  Table,
  TableHead,
  TableBody,
  TableCell,
  TableRow,
  Paper,
  Typography,
  CircularProgress,
  TextField,
  Button,
  Box,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  MenuItem,
  Select,
  FormControl,
  InputLabel,
} from "@mui/material";
import {
  useGetAllWhoStandardsQuery,
  useCreateWhoStandardMutation,
  useDeleteWhoStandardMutation,
  useUpdateWhoStandardMutation,
} from "state/api";

const WhoStandards = () => {
  const { data, isLoading } = useGetAllWhoStandardsQuery();
  const standards = data?.data || [];

  const [createWhoStandard] = useCreateWhoStandardMutation();
  const [deleteWhoStandard] = useDeleteWhoStandardMutation();
  const [updateWhoStandard] = useUpdateWhoStandardMutation();

  const [form, setForm] = useState({ title: "", type: "", content: "" });
  const [editForm, setEditForm] = useState({ id: "", title: "", type: "", content: "" });
  const [openEdit, setOpenEdit] = useState(false);
  const [filterType, setFilterType] = useState("All");

  // Extract unique types for dropdown
  const uniqueTypes = ["All", ...new Set(standards.map((s) => s.type))];

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    await createWhoStandard(form).unwrap();
    setForm({ title: "", type: "", content: "" });
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this WHO standard?")) return;
    await deleteWhoStandard(id).unwrap();
  };

  const handleEditOpen = (standard) => {
    setEditForm({
      id: standard._id,
      title: standard.title,
      type: standard.type,
      content: standard.content,
    });
    setOpenEdit(true);
  };

  const handleEditChange = (e) => {
    setEditForm({ ...editForm, [e.target.name]: e.target.value });
  };

  const handleEditSubmit = async () => {
    await updateWhoStandard({ id: editForm.id, ...editForm }).unwrap();
    setOpenEdit(false);
  };

  const filteredStandards =
    filterType === "All"
      ? standards
      : standards.filter((s) => s.type === filterType);

  if (isLoading)
    return (
      <Box textAlign="center" mt={5}>
        <CircularProgress />
      </Box>
    );

  return (
    <Box>
      <Typography variant="h4" mb={3} fontWeight="bold">
        WHO Standards Management
      </Typography>

      {/* Add new WHO Standard form */}
      <Paper sx={{ p: 3, mb: 4 }}>
        <form
          onSubmit={handleSubmit}
          style={{ display: "flex", gap: "16px", flexWrap: "wrap" }}
        >
          <TextField
            name="title"
            label="Title"
            value={form.title}
            onChange={handleChange}
            required
            fullWidth
          />
          <TextField
            name="type"
            label="Type"
            value={form.type}
            onChange={handleChange}
            required
            fullWidth
          />
          <TextField
            name="content"
            label="Content"
            value={form.content}
            onChange={handleChange}
            required
            fullWidth
          />
          <Button type="submit" variant="contained" sx={{ height: "56px" }}>
            Add Standard
          </Button>
        </form>
      </Paper>

      {/* Filter Dropdown */}
      <Box display="flex" justifyContent="flex-end" mb={2}>
        <FormControl sx={{ minWidth: 200 }}>
          <InputLabel>Filter by Type</InputLabel>
          <Select
            value={filterType}
            label="Filter by Type"
            onChange={(e) => setFilterType(e.target.value)}
          >
            {uniqueTypes.map((type) => (
              <MenuItem key={type} value={type}>
                {type}
              </MenuItem>
            ))}
          </Select>
        </FormControl>
      </Box>

      {/* WHO Standards Table */}
      <Paper>
        <Table>
          <TableHead sx={{ backgroundColor: "#f5f5f5" }}>
            <TableRow>
              <TableCell sx={{ fontWeight: "bold", color: "black" }}>
                Title
              </TableCell>
              <TableCell sx={{ fontWeight: "bold", color: "black" }}>
                Type
              </TableCell>
              <TableCell sx={{ fontWeight: "bold", color: "black" }}>
                Content
              </TableCell>
              <TableCell sx={{ fontWeight: "bold", color: "black" }}>
                Actions
              </TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {filteredStandards.length > 0 ? (
              filteredStandards.map((standard) => (
                <TableRow key={standard._id}>
                  <TableCell>{standard.title}</TableCell>
                  <TableCell>{standard.type}</TableCell>
                  <TableCell>{standard.content}</TableCell>
                  <TableCell>
                    <Button
                      color="primary"
                      variant="outlined"
                      size="small"
                      sx={{ mr: 1 }}
                      onClick={() => handleEditOpen(standard)}
                    >
                      Edit
                    </Button>
                    <Button
                      color="error"
                      variant="outlined"
                      size="small"
                      onClick={() => handleDelete(standard._id)}
                    >
                      Delete
                    </Button>
                  </TableCell>
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell colSpan={4} align="center">
                  No WHO Standards found for this type.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </Paper>

      {/* Edit Dialog */}
      <Dialog open={openEdit} onClose={() => setOpenEdit(false)} fullWidth>
        <DialogTitle>Edit WHO Standard</DialogTitle>
        <DialogContent>
          <TextField
            margin="dense"
            name="title"
            label="Title"
            fullWidth
            value={editForm.title}
            onChange={handleEditChange}
          />
          <TextField
            margin="dense"
            name="type"
            label="Type"
            fullWidth
            value={editForm.type}
            onChange={handleEditChange}
          />
          <TextField
            margin="dense"
            name="content"
            label="Content"
            fullWidth
            multiline
            rows={3}
            value={editForm.content}
            onChange={handleEditChange}
          />
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setOpenEdit(false)}>Cancel</Button>
          <Button onClick={handleEditSubmit} variant="contained">
            Update
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default WhoStandards;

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
  useGetAllEcoTipsQuery,
  useCreateEcoTipMutation,
  useDeleteEcoTipMutation,
  useUpdateEcoTipMutation,
} from "state/api";

const EcoTips = () => {
  const { data, isLoading } = useGetAllEcoTipsQuery();
  const tips = data?.data || [];

  const [createEcoTip] = useCreateEcoTipMutation();
  const [deleteEcoTip] = useDeleteEcoTipMutation();
  const [updateEcoTip] = useUpdateEcoTipMutation();

  const [form, setForm] = useState({ title: "", type: "", content: "" });
  const [editForm, setEditForm] = useState({ id: "", title: "", type: "", content: "" });
  const [openEdit, setOpenEdit] = useState(false);

  const [filterType, setFilterType] = useState("All");

  // Extract unique types for dropdown
  const uniqueTypes = ["All", ...new Set(tips.map((t) => t.type))];

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    await createEcoTip(form).unwrap();
    setForm({ title: "", type: "", content: "" });
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this tip?")) return;
    await deleteEcoTip(id).unwrap();
  };

  const handleEditOpen = (tip) => {
    setEditForm({
      id: tip._id,
      title: tip.title,
      type: tip.type,
      content: tip.content,
    });
    setOpenEdit(true);
  };

  const handleEditChange = (e) => {
    setEditForm({ ...editForm, [e.target.name]: e.target.value });
  };

  const handleEditSubmit = async () => {
    await updateEcoTip({ id: editForm.id, ...editForm }).unwrap();
    setOpenEdit(false);
  };

  const filteredTips =
    filterType === "All" ? tips : tips.filter((t) => t.type === filterType);

  if (isLoading)
    return (
      <Box textAlign="center" mt={5}>
        <CircularProgress />
      </Box>
    );

  return (
    <Box>
      <Typography variant="h4" mb={3} fontWeight="bold">
        EcoTips Management
      </Typography>

      {/* Add new tip form */}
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
            Add Tip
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

      {/* Tips Table */}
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
            {filteredTips.length > 0 ? (
              filteredTips.map((tip) => (
                <TableRow key={tip._id}>
                  <TableCell>{tip.title}</TableCell>
                  <TableCell>{tip.type}</TableCell>
                  <TableCell>{tip.content}</TableCell>
                  <TableCell>
                    <Button
                      color="primary"
                      variant="outlined"
                      size="small"
                      sx={{ mr: 1 }}
                      onClick={() => handleEditOpen(tip)}
                    >
                      Edit
                    </Button>
                    <Button
                      color="error"
                      variant="outlined"
                      size="small"
                      onClick={() => handleDelete(tip._id)}
                    >
                      Delete
                    </Button>
                  </TableCell>
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell colSpan={4} align="center">
                  No EcoTips found for this type.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </Paper>

      {/* Edit Dialog */}
      <Dialog open={openEdit} onClose={() => setOpenEdit(false)} fullWidth>
        <DialogTitle>Edit EcoTip</DialogTitle>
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

export default EcoTips;

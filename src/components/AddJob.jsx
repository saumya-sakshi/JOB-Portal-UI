import React, { useState, useEffect } from "react";
import {
  Box,
  TextField,
  Button,
  Typography,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Snackbar,
  Alert,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
} from "@mui/material";
import axios from "axios";

const AddJob = () => {
  const [jobs, setJobs] = useState([]);
  const [form, setForm] = useState({
    postId: "",
    postProfile: "",
    postDesc: "",
    reqExperience: "",
    postTechStack: "",
  });
  const [open, setOpen] = useState(false);
  const [editOpen, setEditOpen] = useState(false);
  const [editForm, setEditForm] = useState({
    postId: "",
    postProfile: "",
    postDesc: "",
    reqExperience: "",
    postTechStack: "",
  });
  const [editSuccess, setEditSuccess] = useState(false);
  const [deleteMsg, setDeleteMsg] = useState("");
  const [error, setError] = useState("");

  const fetchJobs = async () => {
    try {
      const res = await axios.get("http://localhost:8080/jobPosts");
      setJobs(res.data);
    } catch {
      setError("Failed to fetch jobs.");
    }
  };

  useEffect(() => {
    fetchJobs();
  }, []);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    let techStackArr = form.postTechStack.split(",").map(s => s.trim()).filter(Boolean);
    const body = {
      postId: Number(form.postId),
      postProfile: form.postProfile,
      postDesc: form.postDesc,
      reqExperience: Number(form.reqExperience),
      postTechStack: techStackArr,
    };
    try {
      await axios.post("http://localhost:8080/jobPosts", body);
      setOpen(true);
      setForm({ postId: "", postProfile: "", postDesc: "", reqExperience: "", postTechStack: "" });
      fetchJobs();
    } catch {
      setError("Failed to add job.");
    }
  };

  // ...existing code...
  // Edit handlers
  const handleEditOpen = (job) => {
    setEditForm({
      postId: job.postId || job.id,
      postProfile: job.postProfile,
      postDesc: job.postDesc,
      reqExperience: job.reqExperience,
      postTechStack: Array.isArray(job.postTechStack) ? job.postTechStack.join(", ") : job.postTechStack,
    });
    setEditOpen(true);
  };

  const handleEditChange = (e) => {
    setEditForm({ ...editForm, [e.target.name]: e.target.value });
  };

  const handleEditSubmit = async (e) => {
    e.preventDefault();
    let techStackArr = editForm.postTechStack.split(",").map(s => s.trim()).filter(Boolean);
    const body = {
      postId: Number(editForm.postId),
      postProfile: editForm.postProfile,
      postDesc: editForm.postDesc,
      reqExperience: Number(editForm.reqExperience),
      postTechStack: techStackArr,
    };
    try {
      await axios.put("http://localhost:8080/jobPosts", body);
      setEditSuccess(true);
      setEditOpen(false);
      fetchJobs();
    } catch {
      setError("Failed to edit job.");
    }
  };

  // Delete handler
  const handleDelete = async (id) => {
    try {
      const res = await axios.delete(`http://localhost:8080/jobPosts/${id}`);
      setDeleteMsg(res.data);
      fetchJobs();
    } catch {
      setError("Failed to delete job.");
    }
  };

  return (
    <Box sx={{ mt: 4, px: 2 }}>
      <Typography variant="h4" sx={{ mb: 3, fontWeight: 800, color: '#1976d2', textShadow: '1px 1px 4px #cfdef3' }}>Add New Job</Typography>
      <form onSubmit={handleSubmit} style={{ display: "flex", gap: 24, flexWrap: "wrap", marginBottom: 32, background: 'linear-gradient(120deg, #f6d365 0%, #fda085 100%)', borderRadius: 12, boxShadow: '0 2px 12px #fda08544', padding: 24 }}>
        <TextField label="Job ID" name="postId" value={form.postId} onChange={handleChange} required type="number" sx={{ minWidth: 120, bgcolor: '#fff', borderRadius: 2 }} />
        <TextField label="Profile" name="postProfile" value={form.postProfile} onChange={handleChange} required sx={{ minWidth: 180, bgcolor: '#fff', borderRadius: 2 }} />
        <TextField label="Description" name="postDesc" value={form.postDesc} onChange={handleChange} required sx={{ minWidth: 180, bgcolor: '#fff', borderRadius: 2 }} />
        <TextField label="Experience" name="reqExperience" value={form.reqExperience} onChange={handleChange} required type="number" sx={{ minWidth: 120, bgcolor: '#fff', borderRadius: 2 }} />
        <TextField label="Tech Stack (comma separated)" name="postTechStack" value={form.postTechStack} onChange={handleChange} required sx={{ minWidth: 220, bgcolor: '#fff', borderRadius: 2 }} />
        <Button type="submit" variant="contained" color="primary" sx={{ height: 56, fontWeight: 700, fontSize: 18, borderRadius: 3, boxShadow: 2 }}>Add Job</Button>
      </form>
      {error && <Typography color="error" sx={{ mb: 2 }}>{error}</Typography>}
      <TableContainer component={Paper} sx={{ boxShadow: 4, borderRadius: 4, background: 'linear-gradient(120deg, #e0eafc 0%, #cfdef3 100%)', mt: 2 }}>
        <Table>
          <TableHead>
            <TableRow sx={{ background: 'linear-gradient(90deg, #1976d2 60%, #64b5f6 100%)' }}>
              <TableCell sx={{ color: '#fff', fontWeight: 700 }}>ID</TableCell>
              <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Profile</TableCell>
              <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Description</TableCell>
              <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Experience</TableCell>
              <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Tech Stack</TableCell>
              <TableCell sx={{ color: '#fff', fontWeight: 700 }}>Action</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {jobs.map((job) => (
              <TableRow key={job.postId || job.id} sx={{ '&:hover': { background: '#e3f2fd' } }}>
                <TableCell>{job.postId || job.id}</TableCell>
                <TableCell sx={{ fontWeight: 600, color: '#1976d2' }}>{job.postProfile}</TableCell>
                <TableCell>{job.postDesc}</TableCell>
                <TableCell>{job.reqExperience}</TableCell>
                <TableCell>
                  {Array.isArray(job.postTechStack)
                    ? job.postTechStack.map((tech, idx) => (
                        <Box key={idx} sx={{ display: 'inline-block', px: 1.5, py: 0.5, bgcolor: '#1976d2', color: '#fff', borderRadius: 2, fontSize: '0.95rem', fontWeight: 500, boxShadow: 1, mr: 1, mb: 0.5 }}>{tech}</Box>
                      ))
                    : job.postTechStack}
                </TableCell>
                <TableCell>
                  <Button variant="contained" color="primary" size="small" sx={{ mr: 1, borderRadius: 2, fontWeight: 600, boxShadow: 1 }} onClick={() => handleEditOpen(job)}>Edit</Button>
                  <Button variant="contained" color="error" size="small" sx={{ borderRadius: 2, fontWeight: 600, boxShadow: 1 }} onClick={() => handleDelete(job.postId || job.id)}>Delete</Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
      {/* Add Job Success Popup */}
      <Snackbar open={open} autoHideDuration={3000} onClose={() => setOpen(false)}>
        <Alert onClose={() => setOpen(false)} severity="success" sx={{ width: '100%' }}>
          Job added successfully!
        </Alert>
      </Snackbar>
      {/* Edit Job Dialog */}
      <Dialog open={editOpen} onClose={() => setEditOpen(false)}>
        <DialogTitle sx={{ fontWeight: 700, color: '#1976d2', textAlign: 'center', background: 'linear-gradient(90deg, #e0eafc 60%, #cfdef3 100%)' }}>Edit Job</DialogTitle>
        <form onSubmit={handleEditSubmit}>
          <DialogContent sx={{ display: 'flex', flexDirection: 'column', gap: 2, minWidth: 350, background: 'linear-gradient(120deg, #f6d365 0%, #fda085 100%)', borderRadius: 2 }}>
            <TextField label="Job ID" name="postId" value={editForm.postId} onChange={handleEditChange} required type="number" disabled sx={{ bgcolor: '#fff', borderRadius: 2 }} />
            <TextField label="Profile" name="postProfile" value={editForm.postProfile} onChange={handleEditChange} required sx={{ bgcolor: '#fff', borderRadius: 2 }} />
            <TextField label="Description" name="postDesc" value={editForm.postDesc} onChange={handleEditChange} required sx={{ bgcolor: '#fff', borderRadius: 2 }} />
            <TextField label="Experience" name="reqExperience" value={editForm.reqExperience} onChange={handleEditChange} required type="number" sx={{ bgcolor: '#fff', borderRadius: 2 }} />
            <TextField label="Tech Stack (comma separated)" name="postTechStack" value={editForm.postTechStack} onChange={handleEditChange} required sx={{ bgcolor: '#fff', borderRadius: 2 }} />
          </DialogContent>
          <DialogActions sx={{ background: 'linear-gradient(90deg, #e0eafc 60%, #cfdef3 100%)', borderRadius: 2 }}>
            <Button onClick={() => setEditOpen(false)} color="secondary" sx={{ fontWeight: 600, borderRadius: 2 }}>Cancel</Button>
            <Button type="submit" variant="contained" color="primary" sx={{ fontWeight: 600, borderRadius: 2 }}>Save</Button>
          </DialogActions>
        </form>
      </Dialog>
      {/* Edit Success Popup */}
      <Snackbar open={editSuccess} autoHideDuration={3000} onClose={() => setEditSuccess(false)}>
        <Alert onClose={() => setEditSuccess(false)} severity="success" sx={{ width: '100%' }}>
          Job edited successfully!
        </Alert>
      </Snackbar>
      {/* Delete Success Popup */}
      <Snackbar open={!!deleteMsg} autoHideDuration={3000} onClose={() => setDeleteMsg("")}>
        <Alert onClose={() => setDeleteMsg("")} severity="success" sx={{ width: '100%' }}>
          {deleteMsg}
        </Alert>
      </Snackbar>
    </Box>
  );
};

export default AddJob;

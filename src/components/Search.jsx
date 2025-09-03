import React from 'react'
import {
  AppBar,
  Toolbar,
  Box,
  Card,
  Grid,
  Typography,
  TextField,
  Button,
  InputAdornment,
} from "@mui/material";
  import axios from "axios";
  import { useEffect, useState } from "react";


const Search = () => {
  const [post, setPost] = useState(null);
  const [searchId, setSearchId] = useState("");
  const [searchResult, setSearchResult] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchInitialPosts = async () => {
      try {
        const response = await axios.get(`http://localhost:8080/jobPosts`);
        setPost(response.data);
      } catch (err) {
        setError("Failed to fetch job posts.");
      }
    };
    fetchInitialPosts();
  }, []);

  const handleSearch = async () => {
    if (!searchId) return;
    setError("");
    setSearchResult(null);
    try {
      const response = await axios.get(`http://localhost:8080/jobPosts/${searchId}`);
      setSearchResult(response.data);
    } catch (err) {
      setError("No job post found for this ID.");
    }
  };

  return (


    <Box sx={{
      minHeight: '80vh',
      background: 'linear-gradient(135deg, #e0eafc 0%, #cfdef3 100%)',
      padding: '0',
      borderRadius: 4,
      boxShadow: 2,
    }}>
      <Box sx={{ textAlign: 'center', mt: 4, mb: 2 }}>
        <Typography variant="h3" sx={{ fontWeight: 800, color: '#1976d2', textShadow: '1px 1px 4px #cfdef3' }}>
          Job Portal
        </Typography>
        <Typography variant="h6" color="text.secondary" sx={{ mt: 1 }}>
          Find your dream job from the latest postings
        </Typography>
      </Box>

      {/* Search Bar */}
      <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', mb: 4 }}>
        <TextField
          label="Search by Job Post ID"
          variant="outlined"
          value={searchId}
          onChange={e => setSearchId(e.target.value)}
          sx={{ width: 320, mr: 2, bgcolor: '#fff', borderRadius: 2, boxShadow: 1 }}
          InputProps={{
            endAdornment: (
              <InputAdornment position="end">
                <Button variant="contained" color="primary" onClick={handleSearch} sx={{ borderRadius: 2, fontWeight: 700, fontSize: 16, boxShadow: 1 }}>
                  Search
                </Button>
              </InputAdornment>
            ),
          }}
        />
      </Box>

      {/* Error Message */}
      {error && (
        <Box sx={{ textAlign: 'center', mb: 2 }}>
          <Typography color="error">{error}</Typography>
        </Box>
      )}

      {/* Search Result */}
      {searchResult && (
        <Grid container justifyContent="center" sx={{ mb: 4 }}>
          <Grid item xs={12} md={6} lg={4}>
            <Card
              sx={{
                p: 3,
                borderRadius: 6,
                boxShadow: 8,
                background: 'linear-gradient(120deg, #f6d365 0%, #fda085 100%)',
                color: '#222',
                minHeight: '320px',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                mb: 2,
                transition: 'transform 0.2s',
                '&:hover': {
                  transform: 'scale(1.03)',
                  boxShadow: 12,
                },
              }}
            >
              <Typography variant="h5" sx={{ fontWeight: 700, mb: 1, color: '#1976d2' }}>
                {searchResult.postProfile}
              </Typography>
              <Typography sx={{ color: '#585858', mb: 2 }}>
                <strong>Description:</strong> {searchResult.postDesc}
              </Typography>
              <Typography variant="h6" sx={{ mb: 1 }}>
                <strong>Experience:</strong> {searchResult.reqExperience} years
              </Typography>
              <Box>
                <Typography variant="subtitle1" sx={{ fontWeight: 600, mb: 1 }}>
                  Skills:
                </Typography>
                <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>
                  {searchResult.postTechStack.map((s, i) => (
                    <Box key={i} sx={{
                      px: 1.5,
                      py: 0.5,
                      bgcolor: '#1976d2',
                      color: '#fff',
                      borderRadius: 2,
                      fontSize: '0.95rem',
                      fontWeight: 500,
                      boxShadow: 1,
                      mr: 1,
                      mb: 0.5,
                    }}>
                      {s}
                    </Box>
                  ))}
                </Box>
              </Box>
            </Card>
          </Grid>
        </Grid>
      )}

      {/* All Posts */}
      <Grid container spacing={4} justifyContent="center" sx={{ px: 4 }}>
        {post && post.map((p) => (
          <Grid key={p.id || p.postId} item xs={12} md={6} lg={4}>
            <Card
              sx={{
                p: 3,
                borderRadius: 6,
                boxShadow: 8,
                transition: 'transform 0.2s',
                '&:hover': {
                  transform: 'scale(1.03)',
                  boxShadow: 12,
                },
                background: 'linear-gradient(120deg, #f6d365 0%, #fda085 100%)',
                color: '#222',
                minHeight: '320px',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                mb: 2,
              }}
            >
              <Typography variant="h5" sx={{ fontWeight: 700, mb: 1, color: '#1976d2' }}>
                {p.postProfile}
              </Typography>
              <Typography sx={{ color: '#585858', mb: 2 }}>
                <strong>Description:</strong> {p.postDesc}
              </Typography>
              <Typography variant="h6" sx={{ mb: 1 }}>
                <strong>Experience:</strong> {p.reqExperience} years
              </Typography>
              <Box>
                <Typography variant="subtitle1" sx={{ fontWeight: 600, mb: 1 }}>
                  Skills:
                </Typography>
                <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>
                  {p.postTechStack.map((s, i) => (
                    <Box key={i} sx={{
                      px: 1.5,
                      py: 0.5,
                      bgcolor: '#1976d2',
                      color: '#fff',
                      borderRadius: 2,
                      fontSize: '0.95rem',
                      fontWeight: 500,
                      boxShadow: 1,
                      mr: 1,
                      mb: 0.5,
                    }}>
                      {s}
                    </Box>
                  ))}
                </Box>
              </Box>
            </Card>
          </Grid>
        ))}
      </Grid>
    </Box>
  )
}

export default Search
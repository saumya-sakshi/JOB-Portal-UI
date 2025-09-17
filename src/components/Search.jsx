import React, { useEffect, useState } from 'react';
import {
  Box,
  Card,
  Grid,
  Typography,
  TextField,
  Button,
  InputAdornment,
} from "@mui/material";
import axios from "axios";

const Search = () => {
  const [post, setPost] = useState(null);
  const [keyword, setKeyword] = useState("");
  const [keywordResults, setKeywordResults] = useState([]);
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

  const handleKeywordSearch = async () => {
    if (!keyword) return;
    setError("");
    setKeywordResults([]);
    try {
      const response = await axios.get(`http://localhost:8080/jobPosts/keyword/${keyword}`);
      setKeywordResults(response.data);
    } catch (err) {
      setError("No job posts found for this keyword.");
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

      {/* Keyword Search */}
      <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', mb: 4 }}>
        <TextField
          label="Search by Keyword"
          variant="outlined"
          value={keyword}
          onChange={e => setKeyword(e.target.value)}
          sx={{ width: 320, mr: 2, bgcolor: '#fff', borderRadius: 2, boxShadow: 1 }}
          InputProps={{
            endAdornment: (
              <InputAdornment position="end">
                <Button variant="contained" color="primary" onClick={handleKeywordSearch} sx={{ borderRadius: 2, fontWeight: 700, fontSize: 16, boxShadow: 1 }}>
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

      {/* Keyword Search Results */}
      {keywordResults.length > 0 && (
        <Box sx={{ textAlign: 'center', my: 4 }}>
          <Typography variant="h4" sx={{ fontWeight: 800, color: '#d32f2f', mb: 3 }}>
            Search Results
          </Typography>

          <Grid container spacing={4} justifyContent="center" sx={{ px: 4 }}>
            {keywordResults.map((p) => (
              <Grid key={p.id || p.postId} item xs={12} md={6} lg={4}>
                <Card sx={{
                  p: 3,
                  borderRadius: 6,
                  boxShadow: 12,
                  background: '#ffe0b2',  // Light orange background
                  color: '#222',
                  minHeight: '320px',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  mb: 2,
                }}>
                  <Typography variant="h5" sx={{ fontWeight: 700, mb: 1, color: '#d32f2f' }}>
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
                          bgcolor: '#d32f2f',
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
      )}

      {/* All Posts */}
      <Grid container spacing={4} justifyContent="center" sx={{ px: 4 }}>
        {post && post.map((p) => (
          <Grid key={p.id || p.postId} item xs={12} md={6} lg={4}>
            <Card sx={{
              p: 3,
              borderRadius: 6,
              boxShadow: 8,
              transition: 'transform 0.2s',
              '&:hover': { transform: 'scale(1.03)', boxShadow: 12 },
              background: 'linear-gradient(120deg, #f6d365 0%, #fda085 100%)',
              color: '#222',
              minHeight: '320px',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              mb: 2,
            }}>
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
  );
};

export default Search;

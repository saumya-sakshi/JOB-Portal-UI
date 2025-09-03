import React, { useState } from "react";
import { Box, Tabs, Tab } from "@mui/material";
import Search from "./Search";
import AddJob from "./AddJob";

const Home = () => {
  const [tab, setTab] = useState(0);
  return (
    <Box sx={{ mt: 4, minHeight: '80vh', background: 'linear-gradient(135deg, #e0eafc 0%, #cfdef3 100%)', borderRadius: 4, boxShadow: 2, py: 4 }}>
      <Tabs
        value={tab}
        onChange={(e, v) => setTab(v)}
        centered
        TabIndicatorProps={{ style: { background: '#1976d2', height: 4, borderRadius: 2 } }}
        sx={{ mb: 4, '& .MuiTab-root': { fontWeight: 700, fontSize: 18, color: '#1976d2' }, '& .Mui-selected': { color: '#1565c0' } }}
      >
        <Tab label="All Posts" sx={{ px: 4 }} />
        <Tab label="Add Post" sx={{ px: 4 }} />
      </Tabs>
      {tab === 0 && <Search />}
      {tab === 1 && <AddJob />}
    </Box>
  );
};

export default Home;

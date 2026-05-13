import {
    Box,
    TextField,
    MenuItem,
  } from "@mui/material";
  
  function Filters({
    search,
    setSearch,
    location,
    setLocation,
    industry,
    setIndustry,
    sortOrder,
    setSortOrder
  }) {
    return (
      <Box
        sx={{
          display: "flex",
          gap: 2,
          flexWrap: "wrap",
          marginBottom: 4,
        }}
      >
        <TextField
          label="Search Company"
          variant="outlined"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
  
        <TextField
          select
          label="Location"
          value={location}
          onChange={(e) => setLocation(e.target.value)}
          sx={{ minWidth: 150 }}
        >
          <MenuItem value="All">All</MenuItem>
          <MenuItem value="Bangalore">Bangalore</MenuItem>
          <MenuItem value="Delhi">Delhi</MenuItem>
          <MenuItem value="Mumbai">Mumbai</MenuItem>
        </TextField>
  
        <TextField
          select
          label="Industry"
          value={industry}
          onChange={(e) => setIndustry(e.target.value)}
          sx={{ minWidth: 150 }}
        >
          <MenuItem value="All">All</MenuItem>
          <MenuItem value="Software">Software</MenuItem>
          <MenuItem value="Finance">Finance</MenuItem>
          <MenuItem value="Healthcare">Healthcare</MenuItem>
        </TextField>

        <TextField
            select
            label="Sort By"
            value={sortOrder}
            onChange={(e) => setSortOrder(e.target.value)}
            sx={{ minWidth: 180 }}
            >
            <MenuItem value="">Default</MenuItem>
            <MenuItem value="asc">Name A-Z</MenuItem>
            <MenuItem value="desc">Name Z-A</MenuItem>
            </TextField>
      </Box>
    );
  }
  
  export default Filters;
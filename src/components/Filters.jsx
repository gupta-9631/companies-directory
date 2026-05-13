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
    setSortOrder,
    companiesData,
  }) {
  
    // Dynamic Locations
    const locations = [
      "All",
      ...new Set(
        companiesData.map((company) => company.location)
      ),
    ];
  
    // Dynamic Industries
    const industries = [
      "All",
      ...new Set(
        companiesData.map((company) => company.industry)
      ),
    ];
  
    return (
      <Box
        sx={{
          display: "flex",
          gap: 2,
          flexWrap: "wrap",
          marginBottom: 4,
        }}
      >
        {/* Search */}
        <TextField
          label="Search Company"
          variant="outlined"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
  
        {/* Location Filter */}
        <TextField
          select
          label="Location"
          value={location}
          onChange={(e) => setLocation(e.target.value)}
          sx={{ minWidth: 150 }}
        >
          {locations.map((loc) => (
            <MenuItem key={loc} value={loc}>
              {loc}
            </MenuItem>
          ))}
        </TextField>
  
        {/* Industry Filter */}
        <TextField
          select
          label="Industry"
          value={industry}
          onChange={(e) => setIndustry(e.target.value)}
          sx={{ minWidth: 150 }}
        >
          {industries.map((ind) => (
            <MenuItem key={ind} value={ind}>
              {ind}
            </MenuItem>
          ))}
        </TextField>
  
        {/* Sorting */}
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
import {
    Box,
    TextField,
    MenuItem,
    Button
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

    // clear filter
    const handleClearFilters = () => {
        setSearch("");
        setLocation("All");
        setIndustry("All");
        setSortOrder("");
        setPage(1);
      };

  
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
        <Box
            sx={{
                position: "relative",
                minWidth: "180px",
            }}
            >
            <label
                style={{
                position: "absolute",
                top: "-8px",
                left: "12px",
                backgroundColor: "white",
                padding: "0 4px",
                fontSize: "12px",
                color: "rgba(0, 0, 0, 0.6)",
                fontFamily: "Roboto, sans-serif",
                zIndex: 1,
                }}
            >
                Industry
            </label>

            <select
                value={industry}
                onChange={(e) => setIndustry(e.target.value)}
                style={{
                width: "100%",
                padding: "16.5px 14px",
                border: "1px solid rgba(0, 0, 0, 0.23)",
                borderRadius: "4px",
                fontSize: "16px",
                fontFamily: "Roboto, sans-serif",
                backgroundColor: "white",
                outline: "none",
                cursor: "pointer",
                height: "56px",
                }}
            >
                {industries.map((ind, index) => (
                <option
                    key={`${ind}-${index}`}
                    value={ind}
                >
                    {ind}
                </option>
                ))}
            </select>
            </Box>
  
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

        <Button
        variant="outlined"
        onClick={handleClearFilters}
        >
        Clear Filters
        </Button>
      </Box>
    );
  }
  
  export default Filters;
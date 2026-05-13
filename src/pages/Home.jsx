import CompanyCard from "../components/CompanyCard.jsx";
import Filters from "../components/Filters";
import { useState, useEffect } from "react";
import companiesData from "../data/companies.json";

import {
  Box,
  Pagination,
  CircularProgress 
} from "@mui/material";

function Home() {
  // Search State
  const [search, setSearch] = useState("");

  // Filter States
  const [location, setLocation] = useState("All");
  const [industry, setIndustry] = useState("All");

  // Sorting State
  const [sortOrder, setSortOrder] = useState("");

  // Pagination State
  const [page, setPage] = useState(1);

  //loading State
  const [loading, setLoading] = useState(true);

  // Number of cards per page
  const itemsPerPage = 12;

  // Pagination Change Handler
  const handleChange = (event, value) => {
    setPage(value);
  };

  // Filter Companies
  const filteredCompanies = companiesData.filter((company) => {
    return (
      company.name.toLowerCase().includes(search.toLowerCase()) &&
      (location === "All" || company.location === location) &&
      (industry === "All" || company.industry === industry)
    );
  });

  // Sort Companies
  const sortedCompanies = [...filteredCompanies].sort((a, b) => {
    if (sortOrder === "asc") {
      return a.name.localeCompare(b.name);
    }

    if (sortOrder === "desc") {
      return b.name.localeCompare(a.name);
    }

    return 0;
  });

  // Pagination Logic
  const startIndex = (page - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;

  const paginatedSortedCompanies = sortedCompanies.slice(
    startIndex,
    endIndex
  );

  // Reset page when filters/search/sort changes
  useEffect(() => {
    setPage(1);
  }, [search, location, industry, sortOrder]);

  useEffect(() => {
    setTimeout(() => {
      setLoading(false);
    }, 1000);
  }, []);

  return (
    <Box
      sx={{
        width: "100%",
        padding: {
          xs: 2,
          sm: 3,
          md: 5,
        },
      }}
    >
      {/* Filters Section */}
      <Box sx={{ marginBottom: 4 }}>
        <Filters
          search={search}
          setSearch={setSearch}
          location={location}
          setLocation={setLocation}
          industry={industry}
          setIndustry={setIndustry}
          sortOrder={sortOrder}
          setSortOrder={setSortOrder}
          companiesData={companiesData}
        />
      </Box>

      {/* Company Cards */}
      <Box sx={{ marginBottom: 5 }}>

        {
            loading ? (
                <Box
                sx={{
                    display: "flex",
                    justifyContent: "center",
                    marginTop: 10,
                }}
                >
                <CircularProgress />
                </Box>
            ) : (
                <CompanyCard companies={paginatedSortedCompanies} />
            )
            }
      </Box>

      {/* Pagination */}
      {sortedCompanies.length > itemsPerPage && !loading && (
        <Box
          sx={{
            display: "flex",
            justifyContent: "center",
            marginTop: 4,
          }}
        >
          <Pagination
            count={Math.ceil(
              sortedCompanies.length / itemsPerPage
            )}
            variant="outlined"
            color="primary"
            shape="rounded"
            page={page}
            onChange={handleChange}
          />
        </Box>
      )}
    </Box>
  );
}

export default Home;
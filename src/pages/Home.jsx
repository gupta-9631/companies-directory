import CompanyCard from "../components/CompanyCard.jsx";
import { useState } from "react";
import companiesData from "../data/companies.json";
import Filters from "../components/Filters";

function Home() {
  const [search, setSearch] = useState("");
  const [location, setLocation] = useState("All");
  const [industry, setIndustry] = useState("All");

  const filteredCompanies = companiesData.filter((company) => {
    return (
      company.name.toLowerCase().includes(search.toLowerCase()) &&
      (location === "All" || company.location === location) &&
      (industry === "All" || company.industry === industry)
    );
  });

  return (
    <>
    <Filters
        search={search}
        setSearch={setSearch}
        location={location}
        setLocation={setLocation}
        industry={industry}
        setIndustry={setIndustry}
      />
      <CompanyCard companies={filteredCompanies}/>
    </>
  );
}

export default Home;
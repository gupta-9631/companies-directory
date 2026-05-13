import companies from "../data/companies.json";

function CompanyCard() {
  return (
    <div>
      {companies.map((company) => (
        <div key={company.id}>
          <h3>{company.id}</h3>
          <h2>{company.name}</h2>
          <p>{company.location}</p>
        </div>
      ))}
    </div>
  );
}

export default CompanyCard;
// import companies from "../data/companies.json";

import {
  Card,
  CardContent,
  CardActions,
  Typography,
  Button,
  Grid,
  Box,
} from "@mui/material";

function CompanyCard({companies}) {
  return (
    <Box sx={{ padding: 3 }}>
      <Grid container spacing={3} alignItems="stretch">
        {companies.map((company) => (
          <Grid
            item
            xs={12}
            sm={6}
            md={4}
            lg={3}
            key={company.id}
            sx={{ display: "flex" }}
          >
            <Card
              sx={{
                width: "100%",
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
                borderRadius: 3,
                boxShadow: 3,
              }}
            >
              <CardContent>
                <Typography
                  gutterBottom
                  variant="h5"
                  component="div"
                >
                  {company.name}
                </Typography>

                <Typography variant="body1">
                  <strong>ID:</strong> {company.id}
                </Typography>

                <Typography variant="body1">
                  <strong>Location:</strong> {company.location}
                </Typography>

                <Typography variant="body1">
                  <strong>Industry:</strong> {company.industry}
                </Typography>

                <Typography variant="body1">
                  <strong>Employees:</strong> {company.employees}
                </Typography>
              </CardContent>

              <CardActions sx={{ padding: 2 }}>
                <Button
                  size="small"
                  variant="contained"
                  href={company.website}
                  target="_blank"
                  fullWidth
                >
                  Visit Website
                </Button>
              </CardActions>
            </Card>
          </Grid>
        ))}
      </Grid>
    </Box>
  );
}

export default CompanyCard;
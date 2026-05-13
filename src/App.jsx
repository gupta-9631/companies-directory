import Home from "./pages/Home.jsx"
import { Box } from "@mui/material";

function App() {

  return (
    <Box
    sx={{
      padding: {
        xs: 2,
        sm: 3,
        md: 5,
      },
    }}
  >
    <Home />
  </Box>
  );
}

export default App;

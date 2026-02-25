import { Card, CardContent, Typography, Button } from "@mui/material";
import { Box } from "@mui/material";

function MUICard() {
  return (
    <Box
      sx={{
        minHeight: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: "#eee",
      }}
    >
      <Card sx={{ width: 250, textAlign: "center", padding: 2 }}>
        <CardContent>
          <Typography variant="h6">
            Material UI Card
          </Typography>

          <Typography variant="body2" sx={{ marginBottom: 2 }}>
            Styled using MUI components.
          </Typography>

          <Button variant="contained">
            Click Me
          </Button>
        </CardContent>
      </Card>
    </Box>
  );
}

export default MUICard;
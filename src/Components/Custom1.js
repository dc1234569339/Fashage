import React from "react";
import { Typography, Box, Grid } from "@mui/material";

const Customization = () => {
  return (
    <Box sx={{ padding: "2rem", backgroundColor: "#E8E8E8" }}>
      <Typography
        variant="h4"
        component="h2"
        sx={{
          color: "#FF8C00",
          marginBottom: "1rem",
          textAlign: "center",
          fontWeight: "bold",
        }}
      >
        Why Scarf
      </Typography>
      <Grid container spacing={2} alignItems="center">
        <Grid item xs={12} md={4}>
          <Box
            component="img"
            src="Designer.png"
            alt="Customization"
            sx={{
              width: "100%",
              borderRadius: "8px",
            }}
          />
        </Grid>
        <Grid item xs={12} md={8}>
          <Typography
            variant="body1"
            sx={{
              color: "#1e2b46",
              marginTop: "0.5rem",
              fontSize: "1.2rem", // Increase font size
              lineHeight: "2", // Increase line height
              textAlign: "justify", // Optional: justify text alignment for a cleaner look
            }}
          >
            • Brightens up the office neutrals. <br></br>• Hides ketchup stains.
            <br></br> • Warms u on a chilly evening or harsh thanda thanda AC.
            <br></br> • Prevents your hair tangling up on a long ride. <br></br>
            • Gives u a bit of style. <br></br>• And could be fun in the bedroom
            as well. <br></br>• Also to Cover the neckline when u want it to be
            covered
          </Typography>
        </Grid>
        <Grid item xs={12} md={4}>
          <Box
            component="img"
            src="Designer.png"
            alt="Customization"
            sx={{
              width: "20%",
              borderRadius: "8px",
            }}
          />
        </Grid>
      </Grid>
    </Box>
  );
};

export default Customization;

import React from "react";
import { Typography, Box } from "@mui/material";

function Feed() {
  return (
    <Box sx={{ padding: 3, maxWidth: 800, margin: "0 auto" }}>
      <Typography variant="h4" sx={{ textAlign: "left" }} gutterBottom>
        FASHION, FASHION AND MORE FASHION!
      </Typography>
      <Typography variant="body1" sx={{ textAlign: "left" }} paragraph>
        A specialized brand from the haute design studios of Dipisha Fashline
        Enterprises LLP founded by Deepak Nathwani that aims to revolutionize
        the way the women of India dress.
      </Typography>

      <Typography variant="h5" sx={{ textAlign: "left" }} gutterBottom>
        Our Mission
      </Typography>
      <Typography variant="body1" sx={{ textAlign: "left" }} paragraph>
        To become a brand that will revolutionize the way women dress in India.
      </Typography>

      <Typography variant="h5" sx={{ textAlign: "left" }} gutterBottom>
        Our Vision
      </Typography>
      <Typography variant="body1" sx={{ textAlign: "left" }} paragraph>
        To design top-quality scarves, stoles, and wraps that go with every kind
        of apparel for every occasion and define the style statement of women of
        every age group.
      </Typography>
    </Box>
  );
}

export default Feed;

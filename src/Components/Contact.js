import React from "react";
import { Typography, Box } from "@mui/material";

function ContactForm() {
  return (
    <>
      <div className="iframeparent">
        <iframe
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3766.858514007902!2d73.0171890804257!3d19.24499703979808!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be7bdd695ed32dd%3A0x6ef265c70efadeb5!2sDipisha%20Fashline%20Enterprises%20LLP!5e0!3m2!1sen!2sin!4v1691221252546!5m2!1sen!2sin"
          width="600"
          height="450"
          style={{ border: "0" }}
          allowfullscreen=""
          loading="lazy"
          referrerpolicy="no-referrer-when-downgrade"
          className="iframe hero-mid"
        ></iframe>
      </div>
    <Box
      sx={{ padding: 3, maxWidth: 800, margin: "0 auto", textAlign: "left" }}
    >
    
      <Typography variant="h4" gutterBottom sx={{ textAlign: "center" }}>
        Connect With Us
      </Typography>

      <Typography variant="h5" gutterBottom>
        Our Address
      </Typography>
      <Typography variant="body1" paragraph sx={{ textAlign: "left" }}>
        Dipisha Fashline Enterprises LLP <br />
        I-104, Shree Rajlaxmi Complex, Kalher, <br />
        Bhiwandi 421 302
      </Typography>

      <Typography variant="h5" gutterBottom>
        Tel:
      </Typography>
      <Typography variant="body1" paragraph sx={{ textAlign: "left" }}>
        7021453815
      </Typography>

      <Typography variant="h5" gutterBottom>
        Mob:
      </Typography>
      <Typography variant="body1" paragraph sx={{ textAlign: "left" }}>
        9819490635
      </Typography>

      <Typography variant="h5" gutterBottom>
        Email:
      </Typography>
      <Typography variant="body1" paragraph sx={{ textAlign: "left" }}>
        <a href="mailto:dipishafashline@gmail.com">dipishafashline@gmail.com</a>
      </Typography>
    </Box>
    </>
  );
}

export default ContactForm;

import emailjs from "emailjs-com";
import React, { useState } from "react";
import {
  Box,
  Typography,
  Grid,
  TextField,
  Button,
  Divider,
} from "@mui/material";

function Bulk() {
  const EMAILJS_SERVICE_ID = process.env.REACT_APP_EMAILJS_SERVICE_ID;
  const EMAILJS_TEMPLATE_ID = process.env.REACT_APP_EMAILJS_TEMPLATE_ID;
  const EMAILJS_USER_ID = process.env.REACT_APP_EMAILJS_USER_ID;
  emailjs.init(EMAILJS_USER_ID);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    body: "",
    contactNumber: "",
  });

  const [sent, setsent] = useState();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prevFormData) => ({
      ...prevFormData,
      [name]: value,
    }));
  };

  const sendEmail = async (data) => {
    setsent("Sending...");
    try {
      const message = data.body + "\n Contact Number : " + data.contactNumber;
      const emailParams = {
        to_name: "Deepak Nathwani", // Replace with the recipient's name
        from_name: data.name,
        from_email: data.email,
        subject: data.subject,
        message: message,
        customParam1: data.contactNumber, // Add customParam1 to emailParams
      };

      const response = await emailjs.send(
        EMAILJS_SERVICE_ID,
        EMAILJS_TEMPLATE_ID,
        emailParams
      );

      // alert("Email sent successfully:", data.contactNumber);
      setFormData({
        // Reset the form data to empty strings
        name: "",
        email: "",
        subject: "",
        body: "",
        contactNumber: "",
      });
      setsent("✔️ Email sent successfully ");
      // Display a success message to the user or perform other actions after successful email sending
    } catch (error) {
      console.error("Error sending email:", error);
      // Handle the error, show an error message, etc.
      setsent("Failed Try Again");
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    sendEmail(formData); // Call the sendEmail function we created earlier
  };

  return (
    <div>
      <Box sx={{ padding: "2rem", backgroundColor: "white" }}>
            <Box
              className="form-container"
              sx={{
                padding: "2rem",
                backgroundColor: "white",
                borderRadius: "8px",

                width: { xs: "100%", sm: "80%", md: "60%" }, // Increased width for larger screens
                margin: "0 auto", // Center the form container
              }}
            >
              <Typography
                variant="h6"
                component="h2"
                sx={{
                  marginBottom: "1rem",
                  textAlign: "center",
                  color: "#8B4513",
                }}
              >
                Send a Message To Us!
              </Typography>
              <Typography
                variant="body2"
                sx={{
                  textAlign: "center",
                  color: "green",
                  marginBottom: "1rem",
                }}
              >
                {sent}
              </Typography>
              <form onSubmit={handleSubmit}>
                <TextField
                  fullWidth
                  label="Your Name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  margin="normal"
                  variant="outlined"
                />
                <TextField
                  fullWidth
                  label="Your Email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  margin="normal"
                  variant="outlined"
                />
                <TextField
                  fullWidth
                  label="Your Contact Number"
                  name="contactNumber"
                  value={formData.contactNumber}
                  onChange={handleChange}
                  required
                  margin="normal"
                  variant="outlined"
                  inputProps={{
                    pattern: "\\d{10}",
                    title: "Please enter a valid 10-digit contact number.",
                  }}
                />
                <TextField
                  fullWidth
                  label="Subject"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  required
                  margin="normal"
                  variant="outlined"
                />
                <TextField
                  fullWidth
                  label="Message Body"
                  name="body"
                  value={formData.body}
                  onChange={handleChange}
                  required
                  margin="normal"
                  variant="outlined"
                  multiline
                  rows={4}
                />
                <Button
                  type="submit"
                  variant="contained"
                  color="primary"
                  fullWidth
                  sx={{ marginTop: "1rem" }}
                >
                  Send Email
                </Button>
              </form>
            </Box>
      </Box>
    </div>
  );
}

export default Bulk;

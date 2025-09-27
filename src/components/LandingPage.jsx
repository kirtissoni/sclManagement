import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import AdmissionRequestForm from "./AdmissionRequestForm";
import AppBar from "@mui/material/AppBar";
import Box from "@mui/material/Box";
import Toolbar from "@mui/material/Toolbar";
import Typography from "@mui/material/Typography";
import Button from "@mui/material/Button";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import TextField from "@mui/material/TextField";
import Container from "@mui/material/Container";
import Grid from "@mui/material/Grid";
import Paper from "@mui/material/Paper";
import IconButton from "@mui/material/IconButton";
import SchoolIcon from "@mui/icons-material/School";
import ContactMailIcon from "@mui/icons-material/ContactMail";
import InfoIcon from "@mui/icons-material/Info";
import LoginIcon from "@mui/icons-material/Login";

const LandingPage = () => {
  const navigate = useNavigate();
  const [showAdmissionForm, setShowAdmissionForm] = useState(false);
  const [contact, setContact] = useState({ name: "", email: "", message: "" });

  const handleContactChange = (e) => {
    setContact({ ...contact, [e.target.name]: e.target.value });
  };

  const handleContactSubmit = (e) => {
    e.preventDefault();
    alert("Thank you for contacting us!");
    setContact({ name: "", email: "", message: "" });
  };

  return (
    <Box
      sx={{
        minHeight: "100vh",
        bgcolor: "#f5f6fa",
        display: "flex",
        flexDirection: "column",
      }}
    >
      {/* Top Bar */}
      <AppBar
        position="static"
        color="default"
        elevation={1}
        sx={{ bgcolor: "white" }}
      >
        <Toolbar sx={{ justifyContent: "space-between" }}>
          <Box sx={{ display: "flex", alignItems: "center" }}>
            <IconButton edge="start" color="primary" sx={{ mr: 1 }}>
              <SchoolIcon fontSize="large" />
            </IconButton>
            <Typography variant="h5" color="primary" fontWeight={700}>
              Preeskool
            </Typography>
          </Box>
          <Button
            variant="outlined"
            color="primary"
            startIcon={<LoginIcon />}
            onClick={() => navigate("/login")}
            sx={{ fontWeight: 600 }}
          >
            Login
          </Button>
        </Toolbar>
      </AppBar>

      {/* Main Content */}
      <Container maxWidth="md" sx={{ flexGrow: 1, py: 6 }}>
        <Box textAlign="center" mb={4}>
          <Typography
            variant="h3"
            color="primary"
            fontWeight={700}
            gutterBottom
          >
            Welcome to Preeskool
          </Typography>
          <Typography
            variant="h6"
            color="text.secondary"
            sx={{ maxWidth: 600, mx: "auto", mb: 2 }}
          >
            Preeskool is your all-in-one school management solution.
            Effortlessly manage admissions, students, teachers, exams, fees, and
            more with a secure and user-friendly interface.
          </Typography>
        </Box>
        <Grid
          container
          columns={12}
          columnSpacing={4}
          justifyContent="center"
          alignItems="flex-start"
        >
          {/* About Us */}
          <Grid gridColumn={{ xs: "span 12", md: "span 6" }}>
            <Card elevation={3} sx={{ mb: { xs: 3, md: 0 } }}>
              <CardContent>
                <Box display="flex" alignItems="center" mb={1}>
                  <InfoIcon color="primary" sx={{ mr: 1 }} />
                  <Typography variant="h5" color="primary" fontWeight={600}>
                    About Us
                  </Typography>
                </Box>
                <Typography color="text.secondary">
                  Preeskool is dedicated to simplifying school operations for
                  administrators, teachers, and students. Our platform
                  streamlines daily tasks, enhances communication, and provides
                  powerful tools for academic success.
                </Typography>
              </CardContent>
            </Card>
          </Grid>
          {/* Contact Us & Admission */}
          <Grid gridColumn={{ xs: "span 12", md: "span 6" }}>
            <Paper elevation={3} sx={{ p: 3, mb: 2 }}>
              <Box display="flex" alignItems="center" mb={1}>
                <ContactMailIcon color="primary" sx={{ mr: 1 }} />
                <Typography variant="h6" color="primary" fontWeight={600}>
                  Contact Us
                </Typography>
              </Box>
              <Box component="form" onSubmit={handleContactSubmit}>
                <TextField
                  label="Your Name"
                  name="name"
                  value={contact.name}
                  onChange={handleContactChange}
                  fullWidth
                  required
                  margin="normal"
                />
                <TextField
                  label="Your Email"
                  name="email"
                  type="email"
                  value={contact.email}
                  onChange={handleContactChange}
                  fullWidth
                  required
                  margin="normal"
                />
                <TextField
                  label="Your Message"
                  name="message"
                  value={contact.message}
                  onChange={handleContactChange}
                  fullWidth
                  required
                  multiline
                  rows={3}
                  margin="normal"
                />
                <Button
                  type="submit"
                  variant="contained"
                  color="primary"
                  fullWidth
                  sx={{ mt: 2, fontWeight: 600 }}
                >
                  Send Message
                </Button>
              </Box>
            </Paper>
            <Box
              display="flex"
              flexDirection="column"
              alignItems="center"
              mt={2}
            >
              <Button
                variant="contained"
                color="success"
                size="large"
                sx={{
                  mb: 2,
                  px: 5,
                  fontWeight: 600,
                  borderRadius: 3,
                  boxShadow: 2,
                }}
                onClick={() => setShowAdmissionForm(true)}
              >
                Apply for Admission
              </Button>
              <img
                src="https://img.freepik.com/free-vector/online-certification-illustration_23-2148573638.jpg"
                alt="Admission"
                style={{
                  maxHeight: 160,
                  borderRadius: 12,
                  boxShadow: "0 2px 12px #0001",
                }}
              />
            </Box>
          </Grid>
        </Grid>
      </Container>

      {/* Footer */}
      <Box
        component="footer"
        sx={{
          bgcolor: "primary.main",
          color: "white",
          textAlign: "center",
          py: 2,
          mt: "auto",
        }}
      >
        <Typography variant="body1">
          &copy; {new Date().getFullYear()} Preeskool. All rights reserved.
        </Typography>
      </Box>

      {/* Admission Modal */}
      <AdmissionRequestForm
        show={showAdmissionForm}
        handleClose={() => setShowAdmissionForm(false)}
        handleSubmit={async (formData) => {
          // Map firstName to name for backend compatibility and add required fields
          const payload = {
            ...formData,
            name: formData.firstName,
            role: "student",
          };
          delete payload.firstName;
          try {
            const res = await fetch("/api/admission/v1/apply", {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify(payload),
            });
            if (res.ok) {
              alert("Admission request submitted successfully!");
              setShowAdmissionForm(false);
            } else {
              const data = await res.json();
              alert(data.message || "Failed to submit admission request.");
            }
          } catch (err) {
            alert("Network error. Please try again.");
          }
        }}
      />
    </Box>
  );
};

export default LandingPage;

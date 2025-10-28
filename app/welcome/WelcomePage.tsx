import React from "react";
import { Box } from '@mui/material';
import AuthPage from "./views/AuthPage";
import Header from "./views/clinet/layout/Header";
import Footer from "./views/clinet/layout/Footer";
import HomePage from "./views/clinet/layout/HomePage";

export default function WelcomePage() {
  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
      <Header showAuthButtons={true} />
      <Box component="main" sx={{ flexGrow: 1 }}>
        <HomePage />
      </Box>
      <Footer />
    </Box>
  );
}
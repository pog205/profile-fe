import React from "react";
import { Link } from "react-router";
import { Button, Typography, Box, Paper } from "@mui/material";

export default function UnauthorizedRoute() {
  return (
    <Box 
      display="flex" 
      justifyContent="center" 
      alignItems="center" 
      minHeight="100vh"
      sx={{ bgcolor: '#f5f5f5' }}
    >
      <Paper elevation={3} sx={{ p: 4, textAlign: 'center', maxWidth: 400 }}>
        <Typography variant="h4" component="h1" sx={{ mb: 2, color: 'error.main' }}>
          403 - Không có quyền truy cập
        </Typography>
        <Typography variant="body1" sx={{ mb: 3 }}>
          Bạn không có quyền truy cập vào trang này. Vui lòng liên hệ quản trị viên để được cấp quyền.
        </Typography>
        <Button 
          component={Link} 
          to="/admin/dashboard" 
          variant="contained" 
          sx={{ mr: 2 }}
        >
          Về Dashboard
        </Button>
        <Button 
          component={Link} 
          to="/login" 
          variant="outlined"
        >
          Đăng nhập lại
        </Button>
      </Paper>
    </Box>
  );
}



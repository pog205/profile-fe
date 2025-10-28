import React from 'react';
import { Box, Typography, Container, Link } from '@mui/material';

const Footer: React.FC = () => {
  return (
    <Box
      component="footer"
      sx={{
        bgcolor: '#f5f5f5',
        py: 3,
        mt: 'auto',
        borderTop: '1px solid #e0e0e0',
      }}
    >
      <Container maxWidth="lg">
        <Box 
          sx={{ 
            display: 'flex',
            flexDirection: { xs: 'column', sm: 'row' },
            gap: 4,
            flexWrap: 'wrap'
          }}
        >
          <Box sx={{ flex: { xs: '1 1 100%', sm: '1 1 45%', md: '1 1 22%' }, minWidth: '250px' }}>
            <Typography variant="h6" color="primary" gutterBottom>
              ProFIle App
            </Typography>
            <Typography variant="body2" color="text.secondary">
              Ứng dụng quản lý profile người dùng với tính năng authentication và authorization.
            </Typography>
          </Box>
          
          <Box sx={{ flex: { xs: '1 1 100%', sm: '1 1 45%', md: '1 1 22%' }, minWidth: '250px' }}>
            <Typography variant="h6" gutterBottom>
              Liên kết
            </Typography>
            <Box>
              <Link href="/" color="inherit" sx={{ display: 'block', mb: 1 }}>
                Trang chủ
              </Link>
              <Link href="/login" color="inherit" sx={{ display: 'block', mb: 1 }}>
                Đăng nhập
              </Link>
              <Link href="/admin/dashboard" color="inherit" sx={{ display: 'block', mb: 1 }}>
                Dashboard
              </Link>
            </Box>
          </Box>
          
          <Box sx={{ flex: { xs: '1 1 100%', sm: '1 1 45%', md: '1 1 22%' }, minWidth: '250px' }}>
            <Typography variant="h6" gutterBottom>
              Hỗ trợ
            </Typography>
            <Box>
              <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
                Email: support@profileapp.com
              </Typography>
              <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
                Hotline: 1900-xxxx
              </Typography>
            </Box>
          </Box>
          
          <Box sx={{ flex: { xs: '1 1 100%', sm: '1 1 45%', md: '1 1 22%' }, minWidth: '250px' }}>
            <Typography variant="h6" gutterBottom>
              Thông tin
            </Typography>
            <Box>
              <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
                Phiên bản: 1.0.0
              </Typography>
              <Typography variant="body2" color="text.secondary">
                © 2024 ProFIle App. All rights reserved.
              </Typography>
            </Box>
          </Box>
        </Box>
      </Container>
    </Box>
  );
};

export default Footer;

import React from 'react';
import { Box, Typography, Container, Button, Card, CardContent } from '@mui/material';
import { useNavigate } from 'react-router';

const HomePage: React.FC = () => {
  const navigate = useNavigate();

  return (
    <Box sx={{ flexGrow: 1 }}>
      {/* Hero Section */}
      <Box
        sx={{
          bgcolor: '#06b6d4',
          color: 'white',
          py: 8,
          textAlign: 'center',
        }}
      >
        <Container maxWidth="md">
          <Typography variant="h2" component="h1" gutterBottom>
            Chào mừng đến với ProFIle App
          </Typography>
          <Typography variant="h5" component="p" sx={{ mb: 4 }}>
            Quản lý profile người dùng một cách dễ dàng và hiệu quả
          </Typography>
          <Button
            variant="contained"
            size="large"
            sx={{
              bgcolor: 'white',
              color: '#06b6d4',
              '&:hover': {
                bgcolor: '#f5f5f5',
              },
            }}
            onClick={() => navigate('/login')}
          >
            Bắt đầu ngay
          </Button>
        </Container>
      </Box>

      {/* Features Section */}
      <Container maxWidth="lg" sx={{ py: 8 }}>
        <Typography variant="h3" component="h2" textAlign="center" gutterBottom>
          Tính năng nổi bật
        </Typography>
        
        <Box 
          sx={{ 
            mt: 4,
            display: 'flex',
            flexDirection: { xs: 'column', md: 'row' },
            gap: 4,
            flexWrap: 'wrap'
          }}
        >
          <Box sx={{ flex: { xs: '1 1 100%', md: '1 1 30%' }, minWidth: '300px' }}>
            <Card sx={{ height: '100%', textAlign: 'center' }}>
              <CardContent>
                <Typography variant="h5" component="h3" gutterBottom>
                  🔐 Bảo mật cao
                </Typography>
                <Typography variant="body1">
                  Hệ thống authentication và authorization mạnh mẽ với JWT token
                </Typography>
              </CardContent>
            </Card>
          </Box>
          
          <Box sx={{ flex: { xs: '1 1 100%', md: '1 1 30%' }, minWidth: '300px' }}>
            <Card sx={{ height: '100%', textAlign: 'center' }}>
              <CardContent>
                <Typography variant="h5" component="h3" gutterBottom>
                  👥 Quản lý User
                </Typography>
                <Typography variant="body1">
                  Quản lý thông tin người dùng với phân quyền chi tiết
                </Typography>
              </CardContent>
            </Card>
          </Box>
          
          <Box sx={{ flex: { xs: '1 1 100%', md: '1 1 30%' }, minWidth: '300px' }}>
            <Card sx={{ height: '100%', textAlign: 'center' }}>
              <CardContent>
                <Typography variant="h5" component="h3" gutterBottom>
                  📊 Dashboard
                </Typography>
                <Typography variant="body1">
                  Giao diện quản trị trực quan và dễ sử dụng
                </Typography>
              </CardContent>
            </Card>
          </Box>
        </Box>
      </Container>
    </Box>
  );
};

export default HomePage;
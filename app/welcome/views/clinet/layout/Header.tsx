import React from 'react';
import { AppBar, Toolbar, Typography, Button, Box, Menu, MenuItem } from '@mui/material';
import { Link, useNavigate } from 'react-router';
import { useAuth } from '../../../../contexts/AuthContext';
import { getUserRole } from 'utils/utils';

interface HeaderProps {
  showAuthButtons?: boolean;
}

const Header: React.FC<HeaderProps> = ({ showAuthButtons = true }) => {
  const navigate = useNavigate();
  const { isAuthenticated, logout } = useAuth();
  const [anchorEl, setAnchorEl] = React.useState<null | HTMLElement>(null);

  const handleLogout = () => {
    logout();
    navigate('/');
    setAnchorEl(null);
  };

  const handleMenu = (event: React.MouseEvent<HTMLElement>) => {
    setAnchorEl(event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

  const userRole = getUserRole(); // Lấy role từ token

  return (
    <AppBar position="static" sx={{ bgcolor: '#06b6d4', color: 'white' }}>
      <Toolbar>
        <Typography variant="h6" component="div" sx={{ flexGrow: 1 }}>
          <Link to="/" style={{ color: 'white', textDecoration: 'none' }}>
            ProFIle App
          </Link>
        </Typography>
        
        <Box sx={{ display: 'flex', gap: 2, alignItems: 'center' }}>
          <Button 
            color="inherit" 
            onClick={() => navigate('/')}
          >
            Home
          </Button>
          
          {isAuthenticated ? (
            <>
              {/* Menu dropdown cho user */}
              <Button
                color="inherit"
                onClick={handleMenu}
                sx={{ textTransform: 'none' }}
              >
                {userRole || 'User'} {/* Hiển thị role */}
              </Button>
              
              <Menu
                anchorEl={anchorEl}
                open={Boolean(anchorEl)}
                onClose={handleClose}
                anchorOrigin={{
                  vertical: 'bottom',
                  horizontal: 'right',
                }}
                transformOrigin={{
                  vertical: 'top',
                  horizontal: 'right',
                }}
              >
                <MenuItem onClick={() => { navigate('/infor'); handleClose(); }}>
                  <Typography variant="body2">
                    Profile
                  </Typography>
                </MenuItem>
                <MenuItem onClick={handleClose}>
                  <Typography variant="body2">
                    Role: {userRole}
                  </Typography>
                </MenuItem>
                <MenuItem onClick={handleLogout}>
                  Đăng xuất
                </MenuItem>
              </Menu>
            </>
          ) : (
            <>
              {/* Hiển thị khi chưa đăng nhập */}
              {showAuthButtons && (
                <Button 
                  color="inherit" 
                  onClick={() => navigate('/login')}
                >
                  Đăng nhập
                </Button>
              )}
            </>
          )}
        </Box>
      </Toolbar>
    </AppBar>
  );
};

export default Header;
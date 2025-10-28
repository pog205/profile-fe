import React, { useState, useEffect } from 'react';
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  Box,
  Avatar,
  Typography,
  IconButton
} from '@mui/material';
import {
  Close as CloseIcon,
  Person as PersonIcon
} from '@mui/icons-material';

interface UserResponse {
  id: number;
  username?: string;
  email?: string;
  fullName?: string;
  age?: number;
  address?: string;
  phoneNumber?: string;
  dateOfBirth?: string;
  gender?: boolean;
  roleName?: string;
}

interface ViewUserModalProps {
  open: boolean;
  onClose: () => void;
  user: UserResponse | null;
}

export default function ViewUserModal({ open, onClose, user }: ViewUserModalProps) {
  const [userInfo, setUserInfo] = useState({
    username: '',
    email: '',
    fullName: '',
    age: '',
    address: '',
    phoneNumber: '',
    dateOfBirth: '',
    gender: '',
    roleName: ''
  });

  useEffect(() => {
    if (user) {
      setUserInfo({
        username: user.username || 'N/A',
        email: user.email || 'N/A',
        fullName: user.fullName || 'N/A',
        age: user.age?.toString() || 'N/A',
        address: user.address || 'N/A',
        phoneNumber: user.phoneNumber || 'N/A',
        dateOfBirth: user.dateOfBirth || 'N/A',
        gender: user.gender !== null ? (user.gender ? 'Male' : 'Female') : 'N/A',
        roleName: user.roleName || 'N/A'
      });
    }
  }, [user]);

  const handleClose = () => {
    onClose();
  };

  return (
    <Dialog 
      open={open} 
      onClose={handleClose}
      maxWidth="md"
      fullWidth
      PaperProps={{
        sx: {
          borderRadius: 2,
          minHeight: '70vh'
        }
      }}
    >
      <DialogTitle>
        <Box display="flex" justifyContent="space-between" alignItems="center">
          <Typography variant="h5" fontWeight="bold">
            User Information
          </Typography>
          <IconButton onClick={handleClose} size="small">
            <CloseIcon />
          </IconButton>
        </Box>
      </DialogTitle>

      <DialogContent dividers>
        <Box sx={{ display: 'flex', flexDirection: { xs: 'column', md: 'row' }, gap: 3 }}>
          {/* Left Side - User Information */}
          <Box sx={{ flex: { xs: 1, md: 2 } }}>
            <Box display="flex" flexDirection="column" gap={3}>
              {/* Full Name */}
              <Box>
                <Typography variant="subtitle2" fontWeight="bold" mb={1} color="text.secondary">
                  Full Name
                </Typography>
                <Typography variant="body1" sx={{ p: 1.5, bgcolor: '#f5f5f5', borderRadius: 1 }}>
                  {userInfo.fullName}
                </Typography>
              </Box>

              {/* Display Name (Username) */}
              <Box>
                <Typography variant="subtitle2" fontWeight="bold" mb={1} color="text.secondary">
                  Display Name
                </Typography>
                <Typography variant="body1" sx={{ p: 1.5, bgcolor: '#f5f5f5', borderRadius: 1 }}>
                  {userInfo.username}
                </Typography>
              </Box>

              {/* Email */}
              <Box>
                <Typography variant="subtitle2" fontWeight="bold" mb={1} color="text.secondary">
                  Email
                </Typography>
                <Typography variant="body1" sx={{ p: 1.5, bgcolor: '#f5f5f5', borderRadius: 1 }}>
                  {userInfo.email}
                </Typography>
              </Box>

              {/* Phone Number */}
              <Box>
                <Typography variant="subtitle2" fontWeight="bold" mb={1} color="text.secondary">
                  Phone Number
                </Typography>
                <Typography variant="body1" sx={{ p: 1.5, bgcolor: '#f5f5f5', borderRadius: 1 }}>
                  {userInfo.phoneNumber}
                </Typography>
              </Box>

              {/* Age */}
              <Box>
                <Typography variant="subtitle2" fontWeight="bold" mb={1} color="text.secondary">
                  Age
                </Typography>
                <Typography variant="body1" sx={{ p: 1.5, bgcolor: '#f5f5f5', borderRadius: 1 }}>
                  {userInfo.age}
                </Typography>
              </Box>

              {/* Address */}
              <Box>
                <Typography variant="subtitle2" fontWeight="bold" mb={1} color="text.secondary">
                  Address
                </Typography>
                <Typography variant="body1" sx={{ p: 1.5, bgcolor: '#f5f5f5', borderRadius: 1, minHeight: 60 }}>
                  {userInfo.address}
                </Typography>
              </Box>

              {/* Date of Birth */}
              <Box>
                <Typography variant="subtitle2" fontWeight="bold" mb={1} color="text.secondary">
                  Date of Birth
                </Typography>
                <Typography variant="body1" sx={{ p: 1.5, bgcolor: '#f5f5f5', borderRadius: 1 }}>
                  {userInfo.dateOfBirth}
                </Typography>
              </Box>

              {/* Gender */}
              <Box>
                <Typography variant="subtitle2" fontWeight="bold" mb={1} color="text.secondary">
                  Gender
                </Typography>
                <Typography variant="body1" sx={{ p: 1.5, bgcolor: '#f5f5f5', borderRadius: 1 }}>
                  {userInfo.gender}
                </Typography>
              </Box>

              {/* Role */}
              <Box>
                <Typography variant="subtitle2" fontWeight="bold" mb={1} color="text.secondary">
                  Role
                </Typography>
                <Typography 
                  variant="body1" 
                  sx={{ 
                    p: 1.5, 
                    bgcolor: userInfo.roleName === 'ADMIN' ? '#e3f2fd' : '#f3e5f5', 
                    borderRadius: 1,
                    color: userInfo.roleName === 'ADMIN' ? '#1976d2' : '#7b1fa2',
                    fontWeight: 'medium'
                  }}
                >
                  {userInfo.roleName}
                </Typography>
              </Box>
            </Box>
          </Box>

          {/* Right Side - Profile Photo */}
          <Box sx={{ flex: { xs: 1, md: 1 } }}>
            <Box 
              display="flex" 
              flexDirection="column" 
              alignItems="center" 
              gap={2}
              sx={{
                height: '100%',
                justifyContent: 'flex-start',
                paddingTop: 2
              }}
            >
              <Typography variant="subtitle2" fontWeight="bold" color="text.secondary">
                Profile Photo
              </Typography>
              
              <Box position="relative">
                <Avatar
                  sx={{
                    width: 150,
                    height: 150,
                    backgroundColor: '#f5f5f5',
                    border: '3px solid #e0e0e0'
                  }}
                  src={undefined} // No photo upload functionality
                >
                  <PersonIcon sx={{ fontSize: 80, color: '#999' }} />
                </Avatar>
              </Box>

              <Typography 
                variant="caption" 
                color="text.secondary" 
                textAlign="center"
                sx={{ mt: 1, fontStyle: 'italic' }}
              >
                User profile information
              </Typography>
            </Box>
          </Box>
        </Box>
      </DialogContent>

      <DialogActions sx={{ p: 3, justifyContent: 'center' }}>
        <Button
          variant="contained"
          onClick={handleClose}
          size="large"
          sx={{
            backgroundColor: '#2563eb',
            '&:hover': {
              backgroundColor: '#1d4ed8'
            },
            minWidth: 120
          }}
        >
          Close
        </Button>
      </DialogActions>
    </Dialog>
  );
}
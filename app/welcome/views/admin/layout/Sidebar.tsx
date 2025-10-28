import React, { useState } from 'react';
import {
  Box,
  List,
  ListItem,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  IconButton,
  Typography,
  Collapse,
} from '@mui/material';
import { 
  People as PeopleIcon, 
  Menu as MenuIcon, 
  Dashboard as DashboardIcon,
  Settings as SettingsIcon,
  ExpandLess,
  ExpandMore,
  Person as PersonIcon,
} from '@mui/icons-material';
import { useNavigate, useLocation } from 'react-router';

interface MenuItem {
  id: string;
  label: string;
  icon: React.ReactNode;
  path?: string;
  type: 'single' | 'group';
  subItems?: {
    id: string;
    label: string;
    icon: React.ReactNode;
    path: string;
  }[];
}

interface SidebarProps {
  collapsed?: boolean;
  onToggleCollapse?: () => void;
}

const Sidebar: React.FC<SidebarProps> = ({ collapsed = false, onToggleCollapse }) => {
  const navigate = useNavigate();
  const location = useLocation();
  const [openManagement, setOpenManagement] = useState(true);

  const menuItems = [
    {
      id: 'dashboard',
      label: 'Dashboard',
      icon: <DashboardIcon />,
      path: '/admin/dashboard',
      type: 'single'
    },
    {
      id: 'management',
      label: 'Quản lý',
      icon: <SettingsIcon />,
      type: 'group',
      subItems: [
        {
          id: 'users',
          label: 'Quản lý Users',
          icon: <PersonIcon />,
          path: '/admin/users',
        },
      ]
    },
  ];

  const handleItemClick = (path: string) => {
    navigate(path);
  };

  const handleGroupToggle = (groupId: string) => {
    if (groupId === 'management') {
      setOpenManagement(!openManagement);
    }
  };

  const isActive = (path: string) => {
    return location.pathname === path;
  };

  // Check if any item in a group is active
  const isGroupActive = (subItems?: { id: string; label: string; icon: React.ReactNode; path: string; }[]): boolean => {
    return subItems ? subItems.some(item => isActive(item.path)) : false;
  };

  const sidebarWidth = collapsed ? 60 : 280;

  return (
    <Box
      sx={{
        width: sidebarWidth,
        height: '100vh',
        bgcolor: '#1a1a2e',
        color: 'white',
        transition: 'width 0.3s ease',
        position: 'fixed',
        left: 0,
        top: 0,
        zIndex: 1000,
        overflow: 'hidden',
      }}
    >
      {/* Header */}
      <Box
        sx={{
          p: 2,
          display: 'flex',
          alignItems: 'center',
          justifyContent: collapsed ? 'center' : 'space-between',
          borderBottom: '1px solid #2d2d44',
        }}
      >
        {!collapsed && (
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            <Box
              sx={{
                width: 24,
                height: 24,
                borderRadius: '50%',
                bgcolor: '#06b6d4',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '14px',
              }}
            >
              ♥
            </Box>
            <Typography variant="h6" sx={{ fontWeight: 'bold' }}>
              ProFIle Admin
            </Typography>
          </Box>
        )}
        
        <IconButton
          onClick={onToggleCollapse}
          sx={{
            color: 'white',
            p: 0.5,
          }}
        >
          <MenuIcon />
        </IconButton>
      </Box>

      {/* Navigation Menu */}
      <List sx={{ px: 1, py: 2 }}>
        {menuItems.map((item) => (
          <React.Fragment key={item.id}>
            {item.type === 'single' ? (
              <ListItem disablePadding>
                <ListItemButton
                  onClick={() => handleItemClick(item.path!)}
                  sx={{
                    borderRadius: 1,
                    mb: 0.5,
                    bgcolor: isActive(item.path!) ? '#06b6d4' : 'transparent',
                    '&:hover': {
                      bgcolor: isActive(item.path!) ? '#06b6d4' : 'rgba(255, 255, 255, 0.1)',
                    },
                    px: collapsed ? 1 : 2,
                    py: 1,
                  }}
                >
                  <ListItemIcon
                    sx={{
                      color: 'white',
                      minWidth: collapsed ? 'auto' : 40,
                      justifyContent: collapsed ? 'center' : 'flex-start',
                    }}
                  >
                    {item.icon}
                  </ListItemIcon>
                  
                  {!collapsed && (
                    <ListItemText
                      primary={item.label}
                      sx={{
                        '& .MuiListItemText-primary': {
                          fontSize: '14px',
                          fontWeight: isActive(item.path!) ? 600 : 400,
                        },
                      }}
                    />
                  )}
                </ListItemButton>
              </ListItem>
            ) : (
              // Group item
              <>
                <ListItem disablePadding>
                  <ListItemButton
                    onClick={() => handleGroupToggle(item.id)}
                    sx={{
                      borderRadius: 1,
                      mb: 0.5,
                      bgcolor: isGroupActive(item.subItems) ? '#06b6d4' : 'transparent',
                      '&:hover': {
                        bgcolor: isGroupActive(item.subItems) ? '#06b6d4' : 'rgba(255, 255, 255, 0.1)',
                      },
                      px: collapsed ? 1 : 2,
                      py: 1,
                    }}
                  >
                    <ListItemIcon
                      sx={{
                        color: 'white',
                        minWidth: collapsed ? 'auto' : 40,
                        justifyContent: collapsed ? 'center' : 'flex-start',
                      }}
                    >
                      {item.icon}
                    </ListItemIcon>
                    
                    {!collapsed && (
                      <>
                        <ListItemText
                          primary={item.label}
                          sx={{
                            '& .MuiListItemText-primary': {
                              fontSize: '14px',
                              fontWeight: isGroupActive(item.subItems) ? 600 : 400,
                            },
                          }}
                        />
                        {item.id === 'management' ? (
                          openManagement ? <ExpandLess /> : <ExpandMore />
                        ) : null}
                      </>
                    )}
                  </ListItemButton>
                </ListItem>
                
                {!collapsed && item.subItems && (
                  <Collapse 
                    in={item.id === 'management' ? openManagement : false} 
                    timeout="auto" 
                    unmountOnExit
                  >
                    <List component="div" disablePadding>
                      {item.subItems.map((subItem) => (
                        <ListItem key={subItem.id} disablePadding>
                          <ListItemButton
                            onClick={() => handleItemClick(subItem.path)}
                            sx={{
                              borderRadius: 1,
                              mb: 0.5,
                              ml: 2,
                              bgcolor: isActive(subItem.path) ? '#06b6d4' : 'transparent',
                              '&:hover': {
                                bgcolor: isActive(subItem.path) ? '#06b6d4' : 'rgba(255, 255, 255, 0.1)',
                              },
                              px: 2,
                              py: 0.5,
                            }}
                          >
                            <ListItemIcon
                              sx={{
                                color: 'white',
                                minWidth: 40,
                              }}
                            >
                              {subItem.icon}
                            </ListItemIcon>
                            <ListItemText
                              primary={subItem.label}
                              sx={{
                                '& .MuiListItemText-primary': {
                                  fontSize: '13px',
                                  fontWeight: isActive(subItem.path) ? 600 : 400,
                                },
                              }}
                            />
                          </ListItemButton>
                        </ListItem>
                      ))}
                    </List>
                  </Collapse>
                )}
              </>
            )}
          </React.Fragment>
        ))}
      </List>
    </Box>
  );
};

export default Sidebar;

import React from "react";
import ProtectedRoute from "../../components/ProtectedRoute";
import AdminLayout from "../../welcome/views/admin/AdminLayout";
import { Box, Typography, Card, CardContent, Grid } from '@mui/material';
import {
  People as PeopleIcon,
  Dashboard as DashboardIcon,
  Message as MessageIcon,
  Search as SearchIcon,
} from '@mui/icons-material';

export default function AdminDashboardRoute() {
  const stats = [
    {
      title: 'Tổng Users',
      value: '1,234',
      icon: <PeopleIcon />,
      color: '#06b6d4',
    },
    {
      title: 'Active Projects',
      value: '56',
      icon: <DashboardIcon />,
      color: '#10b981',
    },
    {
      title: 'Messages',
      value: '89',
      icon: <MessageIcon />,
      color: '#f59e0b',
    },
    {
      title: 'Search Queries',
      value: '2,456',
      icon: <SearchIcon />,
      color: '#ef4444',
    },
  ];

  return (
    <ProtectedRoute requiredRoles={['ADMIN']}>
      <AdminLayout title="Admin Dashboard">
        <Box>
          {/* Welcome Section */}
          <Box sx={{ mb: 4 }}>
            <Typography variant="h4" component="h1" gutterBottom>
              Chào mừng đến với Admin Dashboard
            </Typography>
            <Typography variant="body1" color="text.secondary">
              Quản lý và giám sát toàn bộ hệ thống từ đây
            </Typography>
          </Box>

          {/* Stats Cards */}
          <Box sx={{ mb: 4 }}>
            <Typography variant="h5" component="h2" gutterBottom>
              Thống kê tổng quan
            </Typography>
            <Box sx={{ display: 'flex', gap: 3, flexWrap: 'wrap' }}>
              {stats.map((stat, index) => (
                <Card key={index} sx={{ flex: '1 1 200px', minWidth: '200px' }}>
                  <CardContent>
                    <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                      <Box>
                        <Typography variant="h4" component="div" sx={{ fontWeight: 'bold', color: stat.color }}>
                          {stat.value}
                        </Typography>
                        <Typography variant="body2" color="text.secondary">
                          {stat.title}
                        </Typography>
                      </Box>
                      <Box sx={{ color: stat.color, opacity: 0.8 }}>
                        {stat.icon}
                      </Box>
                    </Box>
                  </CardContent>
                </Card>
              ))}
            </Box>
          </Box>

          {/* Quick Actions */}
          <Card>
            <CardContent>
              <Typography variant="h5" component="h2" gutterBottom>
                Thao tác nhanh
              </Typography>
              <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                Các chức năng quản trị thường dùng
              </Typography>
              <Box sx={{ display: 'flex', gap: 2, flexWrap: 'wrap' }}>
                <Box sx={{ p: 2, border: '1px solid #e0e0e0', borderRadius: 1, minWidth: '200px' }}>
                  <Typography variant="h6" gutterBottom>
                    👥 Quản lý Users
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    Thêm, sửa, xóa và phân quyền người dùng
                  </Typography>
                </Box>
                <Box sx={{ p: 2, border: '1px solid #e0e0e0', borderRadius: 1, minWidth: '200px' }}>
                  <Typography variant="h6" gutterBottom>
                    📊 Báo cáo
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    Xem thống kê và báo cáo hệ thống
                  </Typography>
                </Box>
                <Box sx={{ p: 2, border: '1px solid #e0e0e0', borderRadius: 1, minWidth: '200px' }}>
                  <Typography variant="h6" gutterBottom>
                    ⚙️ Cài đặt
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    Cấu hình hệ thống và thông số
                  </Typography>
                </Box>
              </Box>
            </CardContent>
          </Card>
        </Box>
      </AdminLayout>
    </ProtectedRoute>
  );
}
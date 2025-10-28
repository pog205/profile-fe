import React, { useEffect, useState } from "react";
import {
  Paper,
  Typography,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Button,
  Box,
  TextField,
  MenuItem,
  CircularProgress,
  IconButton,
  Select,
  FormControl,
  Tabs,
  Tab,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  DialogContentText
} from "@mui/material";
import { 
  Search as SearchIcon, 
  Refresh as RefreshIcon,
  Edit as EditIcon,
  Delete as DeleteIcon,
  ChevronLeft as ChevronLeftIcon,
  ChevronRight as ChevronRightIcon,
  Visibility as ViewIcon,
  ContentCopy as CopyIcon,
  GetApp as ExportIcon,
  Upload as UploadIcon
} from "@mui/icons-material";
import ContextMenuTableRow from "../../../components/ContextMenuTableRow";
import { getAll, getUserStatistics } from "../../service/userService";
import { importExportService } from "../../service/importExportService"; // Fixed import
import type { SelectOption } from "../../../types/common.types";
import type { 
  UserFilterParams, 
  UserResponse, 
  PaginatedUserResponse,
  UserStatisticsResponse
} from "../../../types/user.types";
import "../../../styles/admin.css";
import "../../../styles/context-menu.css";
import ViewUserModal from './EditUserModal';

const roles: SelectOption[] = [
  { value: 1, label: "Admin" },
  { value: 2, label: "Customer" }
];

export default function User() {
  const [users, setUsers] = useState<UserResponse[]>([]);
  const [loading, setLoading] = useState(false);
  const [totalPages, setTotalPages] = useState(0);
  const [totalElements, setTotalElements] = useState(0);
  const [tabValue, setTabValue] = useState(0);
  
  const [statistics, setStatistics] = useState<UserStatisticsResponse>({
    totalUsers: 0,
    adminCount: 0,
    customerCount: 0
  });
  
  const [filters, setFilters] = useState<UserFilterParams>({
    size: 10,
    page: 0,
    fullname: "",
    roleId: undefined
  });

  const [editModalOpen, setEditModalOpen] = useState(false);
  const [selectedUser, setSelectedUser] = useState<UserResponse | null>(null);

  const fetchStatistics = async () => {
    try {
      const stats = await getUserStatistics();
      setStatistics(stats);
    } catch (error) {
      console.error("Error fetching statistics:", error);
      setStatistics({
        totalUsers: 0,
        adminCount: 0,
        customerCount: 0
      });
    }
  };

  const fetchUsers = async () => {
    setLoading(true);
    try {
      const response: PaginatedUserResponse = await getAll(filters);
      setUsers(response.content || []);
      setTotalPages(response.totalPages || 0);
      setTotalElements(response.totalElements || 0);
    } catch (error) {
      console.error("Error fetching users:", error);
      setUsers([]);
      setTotalPages(0);
      setTotalElements(0);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, [filters.page, filters.size, filters.roleId]);

  useEffect(() => {
    fetchStatistics();
  }, []);

  const refreshData = async () => {
    await Promise.all([fetchUsers(), fetchStatistics()]);
  };

  const handleFilterChange = (field: keyof UserFilterParams, value: any) => {
    setFilters((prev: UserFilterParams) => ({
      ...prev,
      [field]: value,
      page: 0
    }));
    
    if (field === 'roleId') {
      if (value === undefined) setTabValue(0);
      else if (value === 1) setTabValue(1);
      else if (value === 2) setTabValue(2);
    }
  };

  const handleSearch = () => {
    fetchUsers();
  };

  const handleReset = () => {
    setFilters({
      size: 10,
      page: 0,
      fullname: "",
      roleId: undefined
    });
    setTabValue(0);
  };

  const handleTabChange = (event: React.SyntheticEvent, newValue: number) => {
    setTabValue(newValue);
    let newRoleId: number | undefined;
    
    switch(newValue) {
      case 0:
        newRoleId = undefined;
        break;
      case 1:
        newRoleId = 2;
        break;
      case 2:
        newRoleId = 1;
        break;
      default:
        newRoleId = undefined;
    }
    
    setFilters(prev => ({
      ...prev,
      page: 0,
      roleId: newRoleId
    }));
  };

  const handlePrevPage = () => {
    if ((filters.page || 0) > 0) {
      setFilters((prev: UserFilterParams) => ({ ...prev, page: (prev.page || 0) - 1 }));
    }
  };

  const handleNextPage = () => {
    if ((filters.page || 0) < totalPages - 1) {
      setFilters((prev: UserFilterParams) => ({ ...prev, page: (prev.page || 0) + 1 }));
    }
  };

  const handleView = (userId: number) => {
    const user = users.find(u => u.id === userId);
    if (user) {
      setSelectedUser(user);
      setEditModalOpen(true);
    }
  };

  const handleCloseViewModal = () => {
    setEditModalOpen(false);
    setSelectedUser(null);
  };

  const handleCopyUserId = (userId: number) => {
    navigator.clipboard.writeText(userId.toString());
    console.log(`Copied user ID: ${userId}`);
  };

  const handleCopyUserEmail = (email: string) => {
    navigator.clipboard.writeText(email);
    console.log(`Copied email: ${email}`);
  };

  const handleExportUser = (user: UserResponse) => {
    const userDataStr = JSON.stringify(user, null, 2);
    const blob = new Blob([userDataStr], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `user_${user.id}_${user.username || 'data'}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    console.log(`Exported user: ${user.username}`);
  };

  const handleDeleteUser = async (userId: number) => {
    const user = users.find(u => u.id === userId);
    if (window.confirm(`Are you sure you want to delete user "${user?.username || user?.email}"?`)) {
      try {
        console.log(`Deleted user ID: ${userId}`);
        await refreshData();
      } catch (error) {
        console.error("Error deleting user:", error);
      }
    }
  };

  const handleImportUsers = async () => {
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = '.xlsx,.xls,.csv';
    input.onchange = async (event) => {
      const file = (event.target as HTMLInputElement).files?.[0];
      if (file) {
        
      }
    };
    input.click();
  };

  const handleExportAllUsers = async () => {
    try {
      setLoading(true);
      
      // Sử dụng filter hiện tại để export
      const currentFullName = filters.fullname || undefined;
      const currentRoleId = filters.roleId || undefined;
      const currentSize = filters.size || undefined;
      const currentPage = filters.page || undefined;
      
      // Gọi API export với pagination
      await importExportService.exportUsersToExcel(currentFullName, currentRoleId, currentSize, currentPage);
      
      alert('File đã được download thành công!');
      
    } catch (error) {
      console.error('Error exporting users:', error);
      alert('Có lỗi xảy ra khi export file. Vui lòng thử lại!');
    } finally {
      setLoading(false);
    }
  };

  const formatGender = (gender?: boolean) => {
    if (gender === true) return <span className="gender-male">Male</span>;
    if (gender === false) return <span className="gender-female">Female</span>;
    return <span className="gender-unknown">N/A</span>;
  };

  const formatRole = (roleName?: string) => {
    if (!roleName) return <span className="role-chip">N/A</span>;
    
    const roleClass = roleName.toLowerCase() === 'admin' ? 'role-admin' : 
                     roleName.toLowerCase() === 'khách hàng' || roleName.toLowerCase() === 'customer' ? 'role-user' : 'role-user';
    
    return <span className={`role-chip ${roleClass}`}>{roleName}</span>;
  };

  return (
    <>
      <Paper className="admin-card">
        <div className="filter-container">
          <div className="filter-row">
            <TextField
              className="filter-field"
              label="Search by name,email,phone... "
              variant="outlined"
              size="small"
              value={filters.fullname || ""}
              onChange={(e) => handleFilterChange("fullname", e.target.value)}
              placeholder="Enter user name..."
            />
            
            <Button
              className="filter-button filter-search"
              variant="contained"
              startIcon={<SearchIcon />}
              onClick={handleSearch}
              disabled={loading}
            >
              Search
            </Button>

            <Button
              className="filter-button filter-reset"
              variant="outlined"
              startIcon={<RefreshIcon />}
              onClick={handleReset}
              disabled={loading}
            >
              Reset
            </Button>
          </div>
        </div>

        <div className="status-tabs-container">
          <Tabs 
            value={tabValue} 
            onChange={handleTabChange} 
            className="status-tabs"
            TabIndicatorProps={{ className: "tab-indicator" }}
          >
            <Tab 
              label={
                <div className="tab-content">
                  <span className="tab-label">All</span>
                  <span className="tab-count">{statistics.totalUsers}</span>
                </div>
              } 
              className="status-tab"
            />
            <Tab 
              label={
                <div className="tab-content">
                  <span className="tab-label">Admin</span>
                  <span className="tab-count admin-count">
                    {statistics.adminCount}
                  </span>
                </div>
              } 
              className="status-tab"
            />
            <Tab 
              label={
                <div className="tab-content">
                  <span className="tab-label">Customer</span>
                  <span className="tab-count customer-count">
                    {statistics.customerCount}
                  </span>
                </div>
              } 
              className="status-tab"
            />
          </Tabs>
          
          <div className="import-export-buttons">
            <Button
              variant="outlined"
              startIcon={<UploadIcon />}
              onClick={handleImportUsers}
              className="import-button"
              disabled={loading}
            >
              {loading ? 'Importing...' : 'Import'}
            </Button>
            <Button
              variant="outlined"
              startIcon={<ExportIcon />}
              onClick={handleExportAllUsers}
              className="export-button"
              disabled={loading}
            >
              {loading ? 'Exporting...' : 'Export'}
            </Button>
          </div>
        </div>

        <TableContainer>
          <Table className="data-table">
            <TableHead className="table-header">
              <TableRow>
                <TableCell className="table-header-cell">ID</TableCell>
                <TableCell className="table-header-cell">Username</TableCell>
                <TableCell className="table-header-cell">Email</TableCell>
                <TableCell className="table-header-cell">Full Name</TableCell>
                <TableCell className="table-header-cell">Age</TableCell>
                <TableCell className="table-header-cell">Address</TableCell>
                <TableCell className="table-header-cell">Phone</TableCell>
                <TableCell className="table-header-cell">Date of Birth</TableCell>
                <TableCell className="table-header-cell">Gender</TableCell>
                <TableCell className="table-header-cell">Role</TableCell>
                <TableCell className="table-header-cell" align="right">Actions</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {loading ? (
                <TableRow>
                  <TableCell colSpan={11} className="table-loading">
                    <Box display="flex" alignItems="center" justifyContent="center" gap={2}>
                      <CircularProgress size={20} />
                      Loading data...
                    </Box>
                  </TableCell>
                </TableRow>
              ) : users.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={11} className="table-empty">
                    No user data available
                  </TableCell>
                </TableRow>
              ) : (
                users.map((user) => (
                  <ContextMenuTableRow
                    key={user.id}
                    className="table-row"
                    onViewDetails={() => handleView(user.id)}
                    onDelete={() => handleDeleteUser(user.id)}
                    onCopyId={() => handleCopyUserId(user.id)}
                    onCopyEmail={() => handleCopyUserEmail(user.email || '')}
                    onExport={() => handleExportUser(user)}
                  >
                    <TableCell className="table-cell">{user.id}</TableCell>
                    <TableCell className="table-cell">{user.username || "N/A"}</TableCell>
                    <TableCell className="table-cell">{user.email || "N/A"}</TableCell>
                    <TableCell className="table-cell">{user.fullName || "N/A"}</TableCell>
                    <TableCell className="table-cell">{user.age || "N/A"}</TableCell>
                    <TableCell className="table-cell">{user.address || "N/A"}</TableCell>
                    <TableCell className="table-cell">{user.phoneNumber || "N/A"}</TableCell>
                    <TableCell className="table-cell">{user.dateOfBirth || "N/A"}</TableCell>
                    <TableCell className="table-cell">{formatGender(user.gender)}</TableCell>
                    <TableCell className="table-cell">{formatRole(user.roleName)}</TableCell>
                    <TableCell className="table-cell" align="right">
                      <div className="action-buttons">
                        <Button
                          className="action-edit"
                          size="small"
                          startIcon={<EditIcon />}
                          onClick={() => handleView(user.id)}
                        >
                          Edit
                        </Button>
                        <Button
                          className="action-delete"
                          size="small"
                          startIcon={<DeleteIcon />}
                          onClick={() => handleDeleteUser(user.id)}
                        >
                          Delete
                        </Button>
                      </div>
                    </TableCell>
                  </ContextMenuTableRow>
                ))
              )}
            </TableBody>
          </Table>
        </TableContainer>

        <div className="pagination-container">
          <div className="pagination-info">
            <span>Showing {users.length} of {totalElements} results</span>
          </div>
          
          <div className="pagination-controls">
            <div className="pagination-nav">
              <button
                className="pagination-nav-button"
                onClick={handlePrevPage}
                disabled={loading || (filters.page || 0) === 0}
              >
                <ChevronLeftIcon fontSize="small" />
              </button>
              
              <div className="pagination-current">
                Page {(filters.page || 0) + 1} / {totalPages}
              </div>
              
              <button
                className="pagination-nav-button"
                onClick={handleNextPage}
                disabled={loading || (filters.page || 0) >= totalPages - 1}
              >
                <ChevronRightIcon fontSize="small" />
              </button>
            </div>

            <div className="pagination-size-selector">
              <select
                value={filters.size || 10}
                onChange={(e) => handleFilterChange("size", Number(e.target.value))}
                disabled={loading}
              >
                <option value={5}>5 / page</option>
                <option value={10}>10 / page</option>
                <option value={20}>20 / page</option>
                <option value={50}>50 / page</option>
              </select>
            </div>

            <div className="pagination-total">
              Total: {totalElements} records
            </div>
          </div>
        </div>
      </Paper>

      <ViewUserModal
        open={editModalOpen}
        onClose={handleCloseViewModal}
        user={selectedUser}
      />
    </>
  );
}
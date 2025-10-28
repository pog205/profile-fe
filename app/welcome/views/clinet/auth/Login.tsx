import React, { useState } from "react";
import { useNavigate } from "react-router";
import { signin } from "../../../service/authService";
import { toastSuccess, toastError, showLoading, closeLoading } from "../../../../../utils/swalHelper";
import { useAuth } from "../../../../contexts/AuthContext";
import { 
  Box, 
  TextField, 
  Button, 
  Typography, 
  Paper,
  Link
} from '@mui/material';


type LoginProps = {
  onSignupClick?: () => void;
};

export default function Login({ onSignupClick }: LoginProps) {
  
  const navigate = useNavigate();
  const { login } = useAuth();
  const [userName, setUserName] = useState("");
  const [password, setPassword] = useState("");
    
  // Hàm reset form
  const resetForm = () => {
    setUserName("");
    setPassword("");
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // Kiểm tra validation
    if (!userName.trim()) {
      toastError("Vui lòng nhập tên đăng nhập!");
      return;
    }
    
    if (!password.trim()) {
      toastError("Vui lòng nhập mật khẩu!");
      return;
    }

    try {
      // Hiển thị loading
      showLoading("Đang đăng nhập...", "Vui lòng đợi trong giây lát");
      
      const result = await signin({ userName, password });
      
      // Đóng loading
      closeLoading();
      
      // Kiểm tra response và hiển thị thông báo
      if (result && result.message) {
        toastSuccess(result.message); // Hiển thị message từ API: "Đăng nhập thành công"
        
        // Lưu thông tin user vào context
        if (result.data && result.data.userService) {
          const user = {
            id: result.data.userService.id,
            userName: result.data.userService.username,
            email: result.data.userService.email,
            roles: result.data.userService.authorities.map((auth: { authority: string }) => auth.authority),
          };
          login(result.data.token, user);
        }
        
        // Chuyển hướng dựa trên role của user
        setTimeout(() => {
          const userRoles = result.data?.userService?.authorities?.map((auth: { authority: string }) => auth.authority) || [];
          console.log("User Roles:", userRoles); // Debug roles
          if (userRoles.includes('ADMIN')) {
            navigate("/admin/dashboard");
          } else {
            navigate("/");
          }
        }, 1500);
      } else {
        toastSuccess("Đăng nhập thành công!");
        setTimeout(() => {
          navigate("/");
        }, 1500);
      }
      
    } catch (error: any) {
      // Đóng loading nếu có lỗi
      closeLoading();
      
      // Hiển thị lỗi từ API hoặc lỗi mặc định
      if (error.response?.data?.message) {
        toastError(error.response.data.message);
      } else if (error.message) {
        toastError(error.message);
      } else {
        toastError("Đăng nhập thất bại! Vui lòng thử lại.");
      }
    }
  };

  return (
    <Paper elevation={3} sx={{ borderRadius: 3, p: 4, width: 400, bgcolor: 'white' }}>
      <Typography variant="h4" component="h1" sx={{ textAlign: 'center', mb: 3, fontWeight: 'bold' }}>
        Login
      </Typography>
      
      <Box component="form" onSubmit={handleSubmit} autoComplete="off">
        <TextField
          fullWidth
          label="UserName"
          value={userName}
          onChange={(e) => setUserName(e.target.value)}
          sx={{ mb: 2, bgcolor: 'white' }}
          autoComplete="off"
          name="login-username"
        />
        
        <TextField
          fullWidth
          label="Password"
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          sx={{ mb: 2, bgcolor: 'white' }}
          autoComplete="new-password"
          name="login-password"
        />
        
        <Typography variant="body2" sx={{ textAlign: 'right', mb: 2 }}>
          <Link href="#" color="primary">Forgot Your Password?</Link>
        </Typography>
        
        <Button
          type="submit"
          fullWidth
          variant="contained"
          sx={{ mb: 2, py: 1.5, bgcolor: '#06b6d4', '&:hover': { bgcolor: '#0891b2' } }}
        >
          Login
        </Button>
        
        <Typography variant="body2" sx={{ textAlign: 'center' }}>
          Chưa có tài khoản?{' '}
          <Link
            component="button"
            type="button"
            onClick={onSignupClick}
            color="primary"
            sx={{ textDecoration: 'underline' }}
          >
            Đăng ký
          </Link>
        </Typography>
      </Box>
    </Paper>
  );
}
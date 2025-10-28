import React, { useState } from "react";
import { signup } from "../../../service/authService";
import { sendOtp, verifyOtp } from "../../../service/otpService"; // Thêm service OTP
import { toastSuccess, toastError, showLoading, closeLoading } from "../../../../../utils/swalHelper";
import { 
  Box, 
  TextField, 
  Button, 
  Typography, 
  Paper,
  Link
} from '@mui/material';

type SignupProps = {
  onSignupClick?: () => void;
};

export default function Signup({ onSignupClick }: SignupProps) {
    const [email, setEmail] = useState("");
    const [userName, setUserName] = useState("");
    const [password, setPassword] = useState("");
    const [otp, setOtp] = useState("");
    const [isOtpSent, setIsOtpSent] = useState(false);
    const [isEmailVerified, setIsEmailVerified] = useState(false);
    const [countdown, setCountdown] = useState(0);
    const [isCountdownActive, setIsCountdownActive] = useState(false);

    // Hàm reset form
    const resetForm = () => {
        setEmail("");
        setUserName("");
        setPassword("");
        setOtp("");
        setIsOtpSent(false);
        setIsEmailVerified(false);
        setCountdown(0);
        setIsCountdownActive(false);
    };

    // Hàm đếm ngược
    React.useEffect(() => {
        let interval: NodeJS.Timeout;
        if (isCountdownActive && countdown > 0) {
            interval = setInterval(() => {
                setCountdown(countdown - 1);
            }, 1000);
        } else if (countdown === 0) {
            setIsCountdownActive(false);
        }
        return () => clearInterval(interval);
    }, [isCountdownActive, countdown]);

    // Hàm gửi mã OTP
    const handleSendOtp = async () => {
        if (!email.trim()) {
            toastError("Vui lòng nhập email!");
            return;
        }
        
        // Validate email format
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            toastError("Email không đúng định dạng!");
            return;
        }

        try {
            showLoading("Đang gửi mã xác thực...", "Vui lòng đợi");
            
            const result = await sendOtp(email);
            
            closeLoading();
            
            if (result.status === 200) {
                setIsOtpSent(true);
                setCountdown(30);
                setIsCountdownActive(true);
                toastSuccess("Mã xác thực đã được gửi đến email của bạn!");
            } else {
                toastError(result.message || "Gửi mã thất bại!");
            }
            
        } catch (error: any) {
            closeLoading();
            toastError(error.response?.data?.message || "Lỗi gửi mã xác thực!");
        }
    };

    // Hàm xác thực OTP
    const handleVerifyOtp = async () => {
        if (!otp.trim()) {
            toastError("Vui lòng nhập mã xác thực!");
            return;
        }

        try {
            showLoading("Đang xác thực...", "Vui lòng đợi");
            
            const result = await verifyOtp(email, otp);
            
            closeLoading();
            
            if (result.status === 200) {
                setIsEmailVerified(true);
                toastSuccess("Xác thực email thành công!");
            } else {
                toastError(result.message || "Mã xác thực không đúng!");
            }
            
        } catch (error: any) {
            closeLoading();
            toastError(error.response?.data?.message || "Xác thực thất bại!");
        }
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        
        // Kiểm tra validation
        if (!email.trim()) {
            toastError("Vui lòng nhập email!");
            return;
        }
        
        if (!userName.trim()) {
            toastError("Vui lòng nhập tên đăng nhập!");
            return;
        }
        
        if (!password.trim()) {
            toastError("Vui lòng nhập mật khẩu!");
            return;
        }

        if (!isEmailVerified) {
            toastError("Vui lòng xác thực email trước khi đăng ký!");
            return;
        }
        
        // Validate password length
        if (password.length < 6) {
            toastError("Mật khẩu phải có ít nhất 6 ký tự!");
            return;
        }

        try {
            showLoading("Đang tạo tài khoản...", "Vui lòng đợi trong giây lát");
            
            const result = await signup({ email, userName, password });
            
            closeLoading();
            
            if (result && result.message) {
                toastSuccess(result.message);
            } else {
                toastSuccess("Đăng ký thành công!");
            }
            
            resetForm();
            
            setTimeout(() => {
                if (onSignupClick) onSignupClick();
            }, 1500);
            
        } catch (error: any) {
            closeLoading();
            
            if (error.response?.data?.message) {
                toastError(error.response.data.message);
            } else if (error.message) {
                toastError(error.message);
            } else {
                toastError("Đăng ký thất bại! Vui lòng thử lại.");
            }
        }
    };

    return (
        <Paper 
            elevation={3}
            sx={{ 
                borderRadius: 3, 
                p: 4, 
                width: 400,
                bgcolor: 'white'
            }}
        >
            <Typography variant="h4" component="h2" sx={{ mb: 3, fontWeight: 'bold', color: 'black' }}>
                Đăng ký
            </Typography>
            <Box component="form" onSubmit={handleSubmit} autoComplete="off">
                <TextField
                    fullWidth
                    type="text"
                    label="UserName"
                    value={userName}
                    onChange={e => setUserName(e.target.value)}
                    placeholder="yourusername"
                    name="username-unique-signup"
                    sx={{ mb: 2 }}
                    variant="outlined"
                    size="small"
                />

                <Box sx={{ mb: 2, display: 'flex', gap: 1 }}>
                    <TextField
                        fullWidth
                        type="email"
                        label="Email"
                        value={email}
                        onChange={e => setEmail(e.target.value)}
                        placeholder="your@email.com"
                        name="email-unique-signup"
                        variant="outlined"
                        disabled={isEmailVerified}
                        size="small"
                    />
                    <Button
                        variant="outlined"
                        onClick={handleSendOtp}
                        disabled={isEmailVerified || isCountdownActive}
                        sx={{ 
                            minWidth: 120,
                            height: 40,
                            color: isEmailVerified ? 'success.main' : '#06b6d4',
                            borderColor: isEmailVerified ? 'success.main' : '#06b6d4',
                            '&:hover': {
                                borderColor: isEmailVerified ? 'success.main' : '#0891b2'
                            },
                            '&:disabled': {
                                color: 'grey.500',
                                borderColor: 'grey.300'
                            }
                        }}
                    >
                        {isEmailVerified ? '✓ Đã xác thực' : isCountdownActive ? `${countdown}s` : 'Gửi mã'}
                    </Button>
                </Box>

                {isCountdownActive && (
                    <Typography variant="body2" sx={{ mb: 1, color: 'grey.600', fontSize: '0.75rem' }}>

                        Vui lòng đợi {countdown} giây trước khi gửi lại mã
                    </Typography>
                )}
                {isEmailVerified && (
                    <Typography variant="body2" sx={{ mb: 1, color: 'success.main', fontSize: '0.75rem' }}>
                        ✓ Đã xác thực email, bạn có thể tiếp tục đăng ký!
                    </Typography>
                )}
                {isOtpSent && !isEmailVerified && (
                    <Box sx={{ mb: 2, display: 'flex', gap: 1 }}>
                        <TextField
                            fullWidth
                            type="text"
                            label="Mã xác thực"
                            value={otp}
                            onChange={e => setOtp(e.target.value)}
                            placeholder="Nhập mã 6 số"
                            variant="outlined"
                            inputProps={{ maxLength: 6 }}
                            size="small"
                        />
                        <Button
                            variant="contained"
                            onClick={handleVerifyOtp}
                            sx={{ 
                                minWidth: 120,
                                height: 40,
                                bgcolor: '#06b6d4',
                                '&:hover': {
                                    bgcolor: '#0891b2'
                                }
                            }}
                        >
                            Xác thực
                        </Button>
                    </Box>
                )}
                
                <TextField
                    fullWidth
                    type="password"
                    label="Password"
                    value={password}
                    onChange={e => setPassword(e.target.value)}
                    placeholder="Mật khẩu"
                    autoComplete="new-password"
                    name="password-unique-signup"
                    sx={{ mb: 3 }}
                    variant="outlined"
                    size="small"
                />
                
                <Button
                    type="submit"
                    fullWidth
                    variant="contained"
                    disabled={!isEmailVerified}
                    sx={{ 
                        py: 1.5, 
                        fontWeight: 'bold',
                        bgcolor: isEmailVerified ? '#06b6d4' : 'grey.400',
                        '&:hover': {
                            bgcolor: isEmailVerified ? '#0891b2' : 'grey.400'
                        }
                    }}
                >
                    Đăng ký
                </Button>
                
                <Box sx={{ mt: 2, textAlign: 'center' }}>
                    <Typography variant="body2" component="span" sx={{ color: 'text.secondary' }}>
                        Đã có tài khoản?
                    </Typography>
                    <Link
                        component="button"
                        type="button"
                        variant="body2"
                        sx={{ 
                            ml: 1, 
                            color: '#06b6d4',
                            fontWeight: 'bold',
                            textDecoration: 'none',
                            '&:hover': {
                                textDecoration: 'underline'
                            }
                        }}
                        onClick={() => {
                            resetForm();
                            if (onSignupClick) onSignupClick();
                        }}
                    >
                        Đăng nhập
                    </Link>
                </Box>
            </Box>
        </Paper>
    );
}
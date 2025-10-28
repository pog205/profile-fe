// ===== AUTHENTICATION DTO/TYPES =====

// Login request
export interface LoginRequest {
  username: string;
  password: string;
  rememberMe?: boolean;
}

// Login response
export interface LoginResponse {
  accessToken: string;
  refreshToken: string;
  tokenType: string;
  expiresIn: number;
  user: UserInfo;
}

// User info in token
export interface UserInfo {
  id: number;
  username: string;
  email: string;
  fullName: string;
  roles: string[];
  permissions: string[];
  avatar?: string;
}

// Register request
export interface RegisterRequest {
  username: string;
  email: string;
  password: string;
  confirmPassword: string;
  fullName: string;
  age?: number;
  phoneNumber?: string;
  dateOfBirth?: string;
  gender?: boolean;
}

// OTP request
export interface OtpRequest {
  email: string;
  type: 'REGISTER' | 'FORGOT_PASSWORD' | 'VERIFY_EMAIL';
}

// OTP verification request
export interface OtpVerificationRequest {
  email: string;
  otp: string;
  type: 'REGISTER' | 'FORGOT_PASSWORD' | 'VERIFY_EMAIL';
}

// Password reset request
export interface PasswordResetRequest {
  email: string;
  otp: string;
  newPassword: string;
  confirmPassword: string;
}

// Change password request
export interface ChangePasswordRequest {
  currentPassword: string;
  newPassword: string;
  confirmPassword: string;
}

// Forgot password request
export interface ForgotPasswordRequest {
  email: string;
}

// Token refresh request
export interface RefreshTokenRequest {
  refreshToken: string;
}

// Logout request
export interface LogoutRequest {
  refreshToken?: string;
}

// Auth context state
export interface AuthState {
  isAuthenticated: boolean;
  user: UserInfo | null;
  loading: boolean;
  error: string | null;
}

// Auth form validation errors
export interface AuthFormErrors {
  username?: string;
  email?: string;
  password?: string;
  confirmPassword?: string;
  fullName?: string;
  otp?: string;
  currentPassword?: string;
  newPassword?: string;
}

// JWT token payload
export interface JwtPayload {
  sub: string; // user id
  username: string;
  email: string;
  roles: string[];
  iat: number; // issued at
  exp: number; // expires at
}
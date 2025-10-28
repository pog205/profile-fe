import React from 'react';

// ===== USER DTO/TYPES =====

// Base User Response từ API
export interface UserResponse {
  id: number;
  username?: string;
  email?: string;
  fullName?: string;
  age?: number;
  address?: string;
  phoneNumber?: string;
  dateOfBirth?: string;
  gender?: boolean; // true = male, false = female, null = not specified
  roleName?: string; // "ADMIN" | "CUSTOMER"
}

// DTO cho Create User Request
export interface CreateUserRequest {
  username: string;
  email: string;
  password: string;
  fullName?: string;
  age?: number;
  address?: string;
  phoneNumber?: string;
  dateOfBirth?: string;
  gender?: boolean;
  roleName?: string;
}

// DTO cho Update User Request
export interface UpdateUserRequest {
  username?: string;
  email?: string;
  fullName?: string;
  age?: number;
  address?: string;
  phoneNumber?: string;
  dateOfBirth?: string;
  gender?: boolean;
  roleName?: string;
  profilePhoto?: string; // Base64 hoặc URL
}

// DTO cho User Form Data (từ EditUserModal)
export interface UserFormData {
  username: string;
  email: string;
  fullName: string;
  age: string; // String trong form, sẽ convert sang number
  address: string;
  phoneNumber: string;
  dateOfBirth: string;
  gender: string; // "male" | "female" | ""
  roleName: string; // "ADMIN" | "CUSTOMER" | ""
}

// DTO cho Form Validation Errors
export interface UserFormErrors {
  username?: string;
  email?: string;
  fullName?: string;
  age?: string;
  address?: string;
  phoneNumber?: string;
  dateOfBirth?: string;
  gender?: string;
  roleName?: string;
}

// DTO cho User Filter & Pagination
export interface UserFilterParams {
  size?: number;
  page?: number;
  fullname?: string; // Backend expects 'fullname'
  roleId?: number; // 1 = Customer, 2 = Admin
}

// DTO cho Paginated Response
export interface PaginatedUserResponse {
  content: UserResponse[];
  pageNumber: number;
  pageSize: number;
  totalElements: number;
  totalPages: number;
  last?: boolean;
}

// DTO cho User Statistics
export interface UserStatisticsResponse {
  totalUsers: number;
  adminCount: number;
  customerCount: number;
}

// DTO cho Delete User Request
export interface DeleteUserRequest {
  userId: number;
  reason?: string; // Optional deletion reason
}

// DTO cho User Profile Photo Upload
export interface UserPhotoUploadRequest {
  userId: number;
  photo: File | string; // File object hoặc base64 string
}

// DTO cho User Search Result
export interface UserSearchResult {
  users: UserResponse[];
  totalCount: number;
  searchTerm: string;
  filters: UserFilterParams;
}


// Enum cho Role Names
export enum RoleName {
  ADMIN = "ADMIN",
  CUSTOMER = "CUSTOMER"
}

// Type cho Role Options (cho dropdown)
export interface RoleOption {
  value: number; // 1 = Customer, 2 = Admin
  label: string; // "Customer" | "Admin"
  roleName: RoleName;
}

// Type cho Gender Options (cho dropdown)
export interface GenderOption {
  value: string; // "male" | "female"
  label: string; // "Male" | "Female"
  boolValue: boolean; // true | false
}

// DTO cho User Activity Log
export interface UserActivityLog {
  id: number;
  userId: number;
  action: string; // "CREATE" | "UPDATE" | "DELETE" | "LOGIN"
  timestamp: string;
  details?: string;
  performedBy: number; // User ID who performed the action
}

// DTO cho User Export
export interface UserExportRequest {
  roleId?: number;
  fullname?: string;
  format: "xlsx" | "csv" | "pdf";
}

// DTO cho User Import
export interface UserImportRequest {
  file: File;
  skipDuplicates?: boolean;
  updateExisting?: boolean;
}

// DTO cho User Import Result
export interface UserImportResult {
  successCount: number;
  errorCount: number;
  duplicateCount: number;
  errors?: string[];
  importedUsers?: UserResponse[];
}
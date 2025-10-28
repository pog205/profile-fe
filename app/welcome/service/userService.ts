import client from "../utils/axios";
import type { 
  UserFilterParams, 
  UserResponse, 
  PaginatedUserResponse,
  CreateUserRequest,
  UpdateUserRequest,
  UserStatisticsResponse
} from "../../types/user.types";
import type { ApiResponse } from "../../types/common.types";

export async function getAll(params?: UserFilterParams): Promise<PaginatedUserResponse> {
  try {
    const queryParams = new URLSearchParams();
    
    if (params?.size) queryParams.append('size', params.size.toString());
    if (params?.page) queryParams.append('page', params.page.toString());
    if (params?.fullname) queryParams.append('fullname', params.fullname);
    if (params?.roleId) queryParams.append('roleId', params.roleId.toString());

    const response = await client.get<ApiResponse<PaginatedUserResponse>>(`/api/users?${queryParams.toString()}`);
    
    // API trả về: { status, message, data: PaginationResponse }
    // Trong đó data chứa: { content, pageNumber, pageSize, totalElements, totalPages, last }
    return response.data.data;
  } catch (error) {
    console.error("Error fetching users:", error);
    throw error;
  }
}

export async function getUserById(id: number): Promise<UserResponse> {
  try {
    const response = await client.get<ApiResponse<UserResponse>>(`/api/users/${id}`);
    return response.data.data;
  } catch (error) {
    console.error("Error fetching user by id:", error);
    throw error;
  }
}

export async function createUser(data: CreateUserRequest): Promise<UserResponse> {
  try {
    const response = await client.post<ApiResponse<UserResponse>>('/api/users', data);
    return response.data.data;
  } catch (error) {
    console.error("Error creating user:", error);
    throw error;
  }
}

export async function updateUser(id: number, data: UpdateUserRequest): Promise<UserResponse> {
  try {
    const response = await client.put<ApiResponse<UserResponse>>(`/api/users/${id}`, data);
    return response.data.data;
  } catch (error) {
    console.error("Error updating user:", error);
    throw error;
  }
}

export async function deleteUser(id: number): Promise<void> {
  try {
    await client.delete(`/api/users/${id}`);
  } catch (error) {
    console.error("Error deleting user:", error);
    throw error;
  }
}

export async function exportUsers(params?: UserFilterParams): Promise<Blob> {
  try {
    const queryParams = new URLSearchParams();
    
    if (params?.fullname) queryParams.append('fullname', params.fullname);
    if (params?.roleId) queryParams.append('roleId', params.roleId.toString());

    const response = await client.get(`/api/users/export?${queryParams.toString()}`, {
      responseType: 'blob'
    });
    return response.data;
  } catch (error) {
    console.error("Error exporting users:", error);
    throw error;
  }
}

export async function importUsers(file: File): Promise<ApiResponse<string>> {
  try {
    const formData = new FormData();
    formData.append('file', file);

    const response = await client.post<ApiResponse<string>>('/api/users/import', formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
    return response.data;
  } catch (error) {
    console.error("Error importing users:", error);
    throw error;
  }
}

export async function getUserStatistics(): Promise<UserStatisticsResponse> {
  try {
    const response = await client.get('/api/users/statistics');
    return response.data.data;
  } catch (error) {
    console.error("Error fetching user statistics:", error);
    throw error;
  }
}
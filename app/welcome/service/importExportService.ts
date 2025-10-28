import client from "../utils/axios";
import type { ApiResponse } from '../../types/common.types';

const API_BASE_URL = '/api';

// API Service cho Import/Export Users
export const importExportService = {
  // Import users từ file Excel
  importUsersFromExcel: async (filePath: string): Promise<ApiResponse<any>> => {
    try {
      const response = await client.post(`${API_BASE_URL}/import`, null, {
        params: {
          filePath: filePath
        },
        headers: {
          'Content-Type': 'application/json'
        }
      });
      return response.data;
    } catch (error) {
      console.error('Error importing users:', error);
      throw error;
    }
  },

  // Export users ra file Excel
  exportUsersToExcel: async (fullName?: string, roleId?: number, size?: number, page?: number): Promise<void> => {
    try {
      const params: any = {};
      if (fullName) params.fullName = fullName;
      if (roleId !== undefined) params.roleId = roleId;
      if (size !== undefined) params.size = size;
      if (page !== undefined) params.page = page;

      console.log('🚀 [DEBUG] Export params:', params);

      const response = await client.post(`${API_BASE_URL}/export`, null, {
        params: params,
        headers: {
          'Content-Type': 'application/json'
        }
      });

      const apiResponse = response.data;
      
      if (apiResponse.status !== 200) {
        console.error('❌ [DEBUG] API Error:', apiResponse.message);
        throw new Error(apiResponse.message || 'Export failed');
      }

      const exportData = apiResponse.data;
      const fileBase64 = exportData.fileExport;  // Base64 string từ backend
      const fileName = exportData.nameFile;

      console.log('📁 [DEBUG] File info:', {
        fileName: fileName,
        fileBase64Type: typeof fileBase64,
        fileBase64Length: fileBase64 ? fileBase64.length : 'null',
        isBase64String: typeof fileBase64 === 'string'
      });

      // Kiểm tra Base64 string có hợp lệ không
      if (!fileBase64 || typeof fileBase64 !== 'string') {
        throw new Error('fileExport is not a valid Base64 string');
      }

      // Convert Base64 string thành byte array
      const byteCharacters = atob(fileBase64); // Decode Base64
      const byteNumbers = new Array(byteCharacters.length);
      
      for (let i = 0; i < byteCharacters.length; i++) {
        byteNumbers[i] = byteCharacters.charCodeAt(i);
      }
      
      const byteArray = new Uint8Array(byteNumbers);

      console.log('🔄 [DEBUG] Converted from Base64:', {
        originalLength: fileBase64.length,
        decodedLength: byteCharacters.length,
        byteArrayLength: byteArray.length,
        firstTenBytes: Array.from(byteArray.slice(0, 10))
      });

      // Tạo Blob và download
      const blob = new Blob([byteArray], { 
        type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' 
      });
      
      console.log('📦 [DEBUG] Blob info:', {
        size: blob.size,
        type: blob.type
      });

      // Tạo download link
      const url = window.URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.setAttribute('download', fileName);
      
      document.body.appendChild(link);
      link.click();
      
      console.log('✅ [DEBUG] Download triggered successfully');
      
      // Cleanup
      setTimeout(() => {
        link.remove();
        window.URL.revokeObjectURL(url);
        console.log('🧹 [DEBUG] Cleanup completed');
      }, 1000);
      
    } catch (error) {
      console.error('❌ [DEBUG] Error in exportUsersToExcel:', error); 
      throw error;
    }
  }
}
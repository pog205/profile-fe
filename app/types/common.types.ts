// ===== COMMON DTO/TYPES =====

// Standard API Response wrapper
export interface ApiResponse<T> {
  success: boolean;
  message: string;
  data: T;
  code?: number;
  timestamp?: string;
}

// Pagination metadata
export interface PaginationMeta {
  totalElements: number;
  totalPages: number;
  currentPage: number;
  size: number;
  isFirst: boolean;
  isLast: boolean;
  hasNext: boolean;
  hasPrevious: boolean;
}

// Paginated response wrapper
export interface PaginatedResponse<T> {
  data: T[];
  totalElements: number;
  totalPages: number;
  currentPage: number;
  size: number;
  isFirst: boolean;
  isLast: boolean;
  hasNext: boolean;
  hasPrevious: boolean;
}

// Filter parameters base
export interface BaseFilterParams {
  size?: number;
  page?: number;
  sortBy?: string;
  sortDirection?: 'asc' | 'desc';
  search?: string;
}

// Loading states
export interface LoadingState {
  isLoading: boolean;
  error?: string | null;
  data?: any;
}

// Form validation result
export interface ValidationResult {
  isValid: boolean;
  errors: Record<string, string>;
}

// Select option for dropdowns
export interface SelectOption {
  value: string | number;
  label: string;
  disabled?: boolean;
}

// Role types
export interface Role {
  id: number;
  name: string;
  description?: string;
  permissions?: Permission[];
}

// Permission types
export interface Permission {
  id: number;
  name: string;
  resource: string;
  action: string;
}

// File upload types
export interface FileUploadResponse {
  fileName: string;
  fileUrl: string;
  fileSize: number;
  fileType: string;
  uploadedAt: string;
}

// Error response
export interface ErrorResponse {
  success: false;
  message: string;
  errors?: Record<string, string[]>;
  code?: number;
  timestamp?: string;
}

// Toast notification
export interface ToastNotification {
  id: string;
  type: 'success' | 'error' | 'warning' | 'info';
  title: string;
  message: string;
  duration?: number;
  autoClose?: boolean;
}

// Modal props
export interface ModalProps {
  open: boolean;
  onClose: () => void;
  title?: string;
  size?: 'small' | 'medium' | 'large' | 'fullScreen';
}

// Table column definition
export interface TableColumn<T> {
  id: keyof T;
  label: string;
  minWidth?: number;
  maxWidth?: number;
  align?: 'left' | 'center' | 'right';
  sortable?: boolean;
  filterable?: boolean;
  format?: (value: any, row: T) => React.ReactNode;
}

// Table props
export interface TableProps<T> {
  data: T[];
  columns: TableColumn<T>[];
  loading?: boolean;
  pagination?: PaginationMeta;
  onPageChange?: (page: number) => void;
  onSortChange?: (sortBy: string, direction: 'asc' | 'desc') => void;
  onRowClick?: (row: T) => void;
  selectedRows?: T[];
  onSelectionChange?: (selected: T[]) => void;
}

// Search/Filter form
export interface SearchFormProps {
  filters: Record<string, any>;
  onFiltersChange: (filters: Record<string, any>) => void;
  onSearch: () => void;
  onReset: () => void;
  loading?: boolean;
}
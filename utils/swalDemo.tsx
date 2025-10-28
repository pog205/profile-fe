// Demo cách sử dụng swalHelper
import {
  showSuccess,
  showError,
  showWarning,
  showInfo,
  toastSuccess,
  toastError,
  toastWarning,
  toastInfo,
  confirmDelete,
  confirmSave,
  confirmLogout,
  showLoading,
  closeLoading,
  showInput
} from '../utils/swalHelper';

export const SwalDemo = () => {
  
  // Demo các thông báo
  const demoAlerts = () => {
    showSuccess("Thành công!", "Dữ liệu đã được lưu thành công.");
    // showError("Lỗi!", "Có lỗi xảy ra khi xử lý.");
    // showWarning("Cảnh báo!", "Bạn nên kiểm tra lại thông tin.");
    // showInfo("Thông tin", "Đây là thông báo thông tin.");
  };

  // Demo toast
  const demoToasts = () => {
    toastSuccess("Lưu thành công!");
    setTimeout(() => toastError("Có lỗi xảy ra!"), 1000);
    setTimeout(() => toastWarning("Cảnh báo!"), 2000);
    setTimeout(() => toastInfo("Thông tin mới!"), 3000);
  };

  // Demo confirm
  const demoConfirms = async () => {
    const result = await confirmDelete("người dùng này");
    if (result.isConfirmed) {
      toastSuccess("Đã xóa thành công!");
    }
  };

  // Demo input
  const demoInput = async () => {
    const result = await showInput("Nhập tên của bạn", "Tên của bạn...");
    if (result.isConfirmed && result.value) {
      toastSuccess(`Xin chào, ${result.value}!`);
    }
  };

  // Demo loading
  const demoLoading = () => {
    showLoading("Đang tải dữ liệu...", "Vui lòng đợi trong giây lát");
    setTimeout(() => {
      closeLoading();
      toastSuccess("Tải dữ liệu thành công!");
    }, 3000);
  };

  return (
    <div className="p-8 space-y-4">
      <h2 className="text-2xl font-bold mb-6">Demo SweetAlert2 Helper</h2>
      
      <div className="grid grid-cols-2 gap-4">
        <button 
          onClick={demoAlerts}
          className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
        >
          Demo Alerts
        </button>
        
        <button 
          onClick={demoToasts}
          className="bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600"
        >
          Demo Toasts
        </button>
        
        <button 
          onClick={demoConfirms}
          className="bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600"
        >
          Demo Confirms
        </button>
        
        <button 
          onClick={demoInput}
          className="bg-purple-500 text-white px-4 py-2 rounded hover:bg-purple-600"
        >
          Demo Input
        </button>
        
        <button 
          onClick={demoLoading}
          className="bg-yellow-500 text-white px-4 py-2 rounded hover:bg-yellow-600"
        >
          Demo Loading
        </button>
      </div>
    </div>
  );
};

// Cách sử dụng trong các component khác:

// 1. Import các function cần thiết
// import { toastSuccess, showError, confirmDelete } from '../utils/swalHelper';

// 2. Sử dụng trong event handlers
// const handleSave = () => {
//   try {
//     // Logic lưu dữ liệu
//     toastSuccess("Lưu thành công!");
//   } catch (error) {
//     showError("Lỗi!", "Không thể lưu dữ liệu.");
//   }
// };

// const handleDelete = async () => {
//   const result = await confirmDelete("bản ghi này");
//   if (result.isConfirmed) {
//     // Logic xóa
//     toastSuccess("Xóa thành công!");
//   }
// };

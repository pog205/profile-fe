import Swal from "sweetalert2";
import type { SweetAlertIcon } from "sweetalert2";
import "./swalHelper.css"; // Import file CSS custom

export const showToast = (icon: SweetAlertIcon, title: string, position: any = "top-end", showProgress: boolean = true, timer: number = 3000) => {
  Swal.fire({
    toast: true,
    position: position,
    icon,
    title,
    showConfirmButton: false,
    showCloseButton: true,
    timer,
    timerProgressBar: showProgress,
    customClass: {
      popup: "animated-toast",
    },
    didOpen: (toast) => {
      toast.style.animation = "slideIn 0.5s ease-out"; // chỉ chạy vào
    },
    willClose: (toast) => {
      toast.style.animation = "fadeOut 0.5s ease-in-out"; // cho ra ngoài
    }
  });
};

export const showQuickConfirm = (
  title: string,
  text: string,
  icon: SweetAlertIcon = "question",
  confirmButtonText: string = "Đồng ý",
  cancelButtonText: string = "Hủy",
  confirmButtonClass: string = "btn-primary",
  cancelButtonClass: string = "btn-secondary"
) => {
  return Swal.fire({
    title,
    text,
    icon,
    showCancelButton: true,
    confirmButtonText,
    cancelButtonText,
    reverseButtons: true,
    allowOutsideClick: false,
    allowEscapeKey: false,
    customClass: {
      confirmButton: "btn " + confirmButtonClass ,
      cancelButton: "btn " + cancelButtonClass + " me-3",
    },
    buttonsStyling: false, // Bắt buộc để dùng class custom
  });
};

export const showAlert = (
  title: string,
  text: string,
  icon: SweetAlertIcon = "info",
  confirmButtonText: string = "OK",
  confirmButtonClass: string = "btn-success"
) => {
  return Swal.fire({
    title,
    text,
    icon,
    confirmButtonText,
    allowOutsideClick: false,
    allowEscapeKey: false,
    customClass: {
      confirmButton: "btn " + confirmButtonClass,
    },
    buttonsStyling: false, // Bắt buộc để dùng class custom
  });
};

// Thông báo thành công
export const showSuccess = (title: string, text: string = "") => {
  return showAlert(title, text, "success", "Đã hiểu", "btn-success");
};

// Thông báo lỗi
export const showError = (title: string, text: string = "") => {
  return showAlert(title, text, "error", "Đã hiểu", "btn-danger");
};

// Thông báo cảnh báo
export const showWarning = (title: string, text: string = "") => {
  return showAlert(title, text, "warning", "Đã hiểu", "btn-warning");
};

// Thông báo thông tin
export const showInfo = (title: string, text: string = "") => {
  return showAlert(title, text, "info", "Đã hiểu", "btn-info");
};

// Toast thành công
export const toastSuccess = (title: string) => {
  showToast("success", title);
};

// Toast lỗi
export const toastError = (title: string) => {
  showToast("error", title);
};

// Toast cảnh báo
export const toastWarning = (title: string) => {
  showToast("warning", title);
};

// Toast thông tin
export const toastInfo = (title: string) => {
  showToast("info", title);
};

// Confirm xóa
export const confirmDelete = (itemName = "mục này") => {
  return showQuickConfirm(
    "Xác nhận xóa",
    `Bạn có chắc chắn muốn xóa ${itemName}? Hành động này không thể hoàn tác.`,
    "warning",
    "Xóa",
    "Hủy",
    "btn-danger",
    "btn-secondary"
  );
};

// Confirm lưu
export const confirmSave = (message: string = "Bạn có muốn lưu các thay đổi?") => {
  return showQuickConfirm(
    "Xác nhận lưu",
    message,
    "question",
    "Lưu",
    "Hủy",
    "btn-primary",
    "btn-secondary"
  );
};

// Confirm logout
export const confirmLogout = () => {
  return showQuickConfirm(
    "Đăng xuất",
    "Bạn có chắc chắn muốn đăng xuất?",
    "question",
    "Đăng xuất",
    "Hủy",
    "btn-danger",
    "btn-secondary"
  );
};

// Loading dialog
export const showLoading = (title: string = "Đang xử lý...", text: string = "Vui lòng đợi") => {
  Swal.fire({
    title,
    text,
    allowOutsideClick: false,
    allowEscapeKey: false,
    showConfirmButton: false,
    didOpen: () => {
      Swal.showLoading();
    }
  });
};

// Đóng loading
export const closeLoading = () => {
  Swal.close();
};

// Input dialog
export const showInput = (
  title: string,
  inputPlaceholder: string = "Nhập giá trị...",
  inputType: string = "text",
  inputValue: string = ""
) => {
  return Swal.fire({
    title,
    input: inputType as any,
    inputPlaceholder,
    inputValue,
    showCancelButton: true,
    confirmButtonText: "Xác nhận",
    cancelButtonText: "Hủy",
    inputValidator: (value: string) => {
      if (!value) {
        return "Vui lòng nhập giá trị!";
      }
    },
    customClass: {
      confirmButton: "btn btn-primary",
      cancelButton: "btn btn-secondary me-3",
    },
    buttonsStyling: false,
  });
};

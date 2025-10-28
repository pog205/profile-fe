// Hàm parse JWT token
export const parseJwt = (token: string | null) => {
  if (!token) return null;
  try {
    const base64Url = token.split('.')[1];
    const base64 = base64Url.replace(/-/g, '+').replace(/_/g, '/');
    const jsonPayload = decodeURIComponent(
      atob(base64)
        .split('')
        .map((c) => `%${('00' + c.charCodeAt(0).toString(16)).slice(-2)}`)
        .join('')
    );
    return JSON.parse(jsonPayload);
  } catch (error) {
    console.error('Invalid token:', error);
    return null;
  }
};

// Lấy user object từ token
export const getUserFromToken = () => {
  if (typeof window === "undefined") {
    return null; // Không có `localStorage` trong môi trường server
  }
  const token = localStorage.getItem("token");
  console.log("Token from localStorage (key=token):", token); // Debug log
  const userData = parseJwt(token);
  console.log("Parsed user data:", userData); // Debug log
  return userData;
};

// Lấy từng trường nhỏ
export const getUserId = () => getUserFromLocalStorage()?.id;
export const getUserEmail = () => getUserFromLocalStorage()?.email;
export const getUserFullName = () => getUserFromLocalStorage()?.fullName;
export const getUserRole = () => getUserFromLocalStorage()?.role;
export const getUserPhone = () => getUserFromLocalStorage()?.phone;

// Lấy user object từ localStorage
export const getUserFromLocalStorage = () => {
  if (typeof window === "undefined") {
    return null; // Không có `localStorage` trong môi trường server
  }
  const user = localStorage.getItem("user");
  if (!user) {
    console.error("No user data found in localStorage.");
    return null;
  }
  try {
    return JSON.parse(user); // Parse JSON để lấy object
  } catch (error) {
    console.error("Error parsing user data from localStorage:", error);
    return null;
  }
};
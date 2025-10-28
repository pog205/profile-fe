import { useEffect, useState } from "react";
import { getInforById } from "../../service/inforService";
import { updateUser } from "../../service/userService";
import type { ChangeEvent, FormEvent } from "react";
import { Sidebar } from "./layout/Sidebar";
import { AvatarUploader } from "./profile/AvatarUploader";
import { useLocation, useNavigate } from "react-router";
import Header from "./layout/Header";
import { getUserId } from "utils/utils";

type NullableNumber = number | "";

interface UserProfile {
  id: NullableNumber;
  username: string;
  email: string;
  fullName: string;
  age: NullableNumber;
  address: string;
  phoneNumber: string;
  dateOfBirth: string;
  roleName: string;
  gender?: string; // Thêm trường giới tính
}

const pageShellStyle: React.CSSProperties = {
  width: "100%",
  background: "#f8fafc",
};

const contentMaxStyle: React.CSSProperties = {
  width: "100%",
  height: "100%",
};

const pageWrapStyle: React.CSSProperties = {
  display: "flex",
  gap: 16,
  margin: "16px 0",
};

const containerStyle: React.CSSProperties = {
  flex: 1,
  padding: 24,
  borderRadius: 12,
  background: "#ffffff",
  color: "#111827",
  boxShadow: "0 8px 24px rgba(0,0,0,.08)",
};

const sectionHeaderStyle: React.CSSProperties = {
  fontSize: 22,
  fontWeight: 700,
  marginBottom: 16,
};

const gridStyle: React.CSSProperties = {
  display: "grid",
  gridTemplateColumns: "1fr 1fr",
  gap: 16,
};

const fieldStyle: React.CSSProperties = {
  display: "flex",
  flexDirection: "column",
};

const labelStyle: React.CSSProperties = {
  fontSize: 14,
  color: "#cbd5e1",
  marginBottom: 6,
};

const inputStyle: React.CSSProperties = {
  padding: "12px 14px",
  borderRadius: 10,
  border: "1px solid #e5e7eb",
  background: "#f9fafb",
  color: "#111827",
  outline: "none",
};

const actionsStyle: React.CSSProperties = {
  display: "flex",
  gap: 12,
  justifyContent: "flex-end",
  marginTop: 20,
};

const buttonPrimary: React.CSSProperties = {
  padding: "10px 16px",
  background: "linear-gradient(135deg,#7c3aed,#db2777)",
  color: "white",
  border: 0,
  borderRadius: 10,
  cursor: "pointer",
  fontWeight: 600,
};

const buttonSecondary: React.CSSProperties = {
  padding: "10px 16px",
  background: "#e5e7eb",
  color: "#111827",
  border: 0,
  borderRadius: 10,
  cursor: "pointer",
  fontWeight: 600,
};

const bannerStyle: React.CSSProperties = {
  height: 80,
  borderRadius: 12,
  background: "linear-gradient(90deg,#c7d2fe,#fef3c7)",
  marginBottom: 16,
};

const userRowStyle: React.CSSProperties = {
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",
  marginBottom: 12,
};

const emailContainerStyle: React.CSSProperties = {
  display: "flex",
  alignItems: "center",
  gap: 8,
  padding: "12px 14px",
  borderRadius: 10,
  border: "1px solid #e5e7eb",
  background: "#f9fafb",
};

const emailTextStyle: React.CSSProperties = {
  flex: 1,
  color: "#111827",
  background: "transparent",
  border: "none",
  outline: "none",
  fontSize: "14px",
};

const changeButtonStyle: React.CSSProperties = {
  padding: "4px 12px",
  background: "#e0e7ff",
  color: "#3730a3",
  border: "none",
  borderRadius: 6,
  cursor: "pointer",
  fontSize: "12px",
  fontWeight: 500,
};

export const Infor = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [profile, setProfile] = useState<UserProfile>({
    id: "",
    username: "",
    email: "",
    fullName: "",
    age: "",
    address: "",
    phoneNumber: "",
    dateOfBirth: "",
    roleName: "",
  });
  const [avatarFile, setAvatarFile] = useState<File | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [isEditing, setIsEditing] = useState(false);
  const [isEditingEmail, setIsEditingEmail] = useState(false);

  const path = useLocation().pathname.replace(/^\//, "");
  const activeKey = path === "infor" || path === "profile" ? "profile" : path || "profile";

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const userId = getUserId(); // Lấy ID từ localStorage
        const data = await getInforById(userId); // Gọi API để lấy thông tin người dùng
        setProfile(data.data); // Cập nhật state với dữ liệu từ API
      } catch (err) {
        setError("Có lỗi xảy ra khi lấy thông tin người dùng.");
      } finally {
        setLoading(false);
      }
    };

    fetchProfile();
  }, []);

  const handleChange = (e: ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setProfile((prev) => ({ ...prev, [name]: value }));
  };

  const handleNumberChange = (e: ChangeEvent<HTMLInputElement>, field: keyof Pick<UserProfile, "id" | "age">) => {
    const value = e.target.value;
    const numeric = value === "" ? "" : Number(value.replace(/[^0-9]/g, ""));
    setProfile((prev) => ({ ...prev, [field]: numeric as NullableNumber }));
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    try {
              const userId = getUserId(); // Lấy ID từ localStorage

      if (!userId) {
        alert("Không tìm thấy ID người dùng.");
        return;
      }
      const response = await updateUser(userId, profile); // Gọi API để cập nhật thông tin
      console.log("User updated successfully:", response);
      alert("Cập nhật thông tin thành công!");
      setIsEditing(false); // Thoát chế độ chỉnh sửa
    } catch (error) {
      console.error("Error updating user:", error);
      alert("Có lỗi xảy ra khi cập nhật thông tin.");
    }
  };

  const handleReset = () => {
    setProfile({
      id: "",
      username: "",
      email: "",
      fullName: "",
      age: "",
      address: "",
      phoneNumber: "",
      dateOfBirth: "",
      roleName: "",
    });
  };

  if (loading) return <p>Đang tải...</p>;
  if (error) return <p>{error}</p>;

  return (
    <div style={pageShellStyle}>
      <Header />
      <div style={contentMaxStyle}>
        <div style={pageWrapStyle}>
          <Sidebar
            items={[
              { key: "profile", label: "User profile" },
              { key: "post", label: "Post" },
              { key: "2fa", label: "2FA" },
              { key: "preferences", label: "Preferences" },
              { key: "logout", label: "Log Out" },
            ]}
            activeKey={activeKey}
            onSelect={(key) => {
              if (key === "logout") return;
              navigate(`/${key}`);
            }}
          />
          <div style={containerStyle}>
            <div style={bannerStyle} />
            <div style={userRowStyle}>
              <AvatarUploader
                username={profile.username}
                onUsernameChange={(value) => setProfile((p) => ({ ...p, username: value }))}
                onImageChange={(file) => setAvatarFile(file)}
              />
              {!isEditing && (
                <button type="button" style={buttonSecondary} onClick={() => setIsEditing(true)}>
                  Edit
                </button>
              )}
            </div>
            <div style={sectionHeaderStyle}>Thông tin</div>
            <form onSubmit={handleSubmit}>
              <div style={gridStyle}>
                <div style={fieldStyle}>
                  <label style={labelStyle}>Username</label>
                  <input
                    style={inputStyle}
                    type="text"
                    name="username"
                    placeholder="Tên đăng nhập"
                    value={profile.username}
                    onChange={handleChange}
                    disabled={!isEditing}
                  />
                </div>
                <div style={fieldStyle}>
                  <label style={labelStyle}>Email</label>
                  {!isEditingEmail ? (
                    <div style={emailContainerStyle}>
                      <span style={emailTextStyle}>{profile.email || "Chưa có email"}</span>
                      <button
                        type="button"
                        style={changeButtonStyle}
                        onClick={() => setIsEditingEmail(true)}
                      >
                        Thay đổi
                      </button>
                    </div>
                  ) : (
                    <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                      <input
                        style={inputStyle}
                        type="email"
                        name="email"
                        placeholder="email@example.com"
                        value={profile.email}
                        onChange={handleChange}
                        autoFocus
                      />
                      <div style={{ display: "flex", gap: 8 }}>
                        <button
                          type="button"
                          style={{ ...changeButtonStyle, background: "#f3f4f6", color: "#374151" }}
                          onClick={() => setIsEditingEmail(false)}
                        >
                          Hủy
                        </button>
                        <button
                          type="button"
                          style={changeButtonStyle}
                          onClick={() => {
                            setIsEditingEmail(false);
                            // Có thể thêm logic lưu email riêng ở đây nếu cần
                          }}
                        >
                          Lưu
                        </button>
                      </div>
                    </div>
                  )}
                </div>
                <div style={fieldStyle}>
                  <label style={labelStyle}>Họ và tên</label>
                  <input
                    style={inputStyle}
                    type="text"
                    name="fullName"
                    placeholder="Nguyễn Văn A"
                    value={profile.fullName}
                    onChange={handleChange}
                    disabled={!isEditing}
                  />
                </div>
                    <div style={fieldStyle}>
                  <label style={labelStyle}>Tuổi</label>
                  <input
                    style={inputStyle}
                    type="text"
                    inputMode="numeric"
                    name="age"
                    placeholder="18"
                    value={profile.age}
                    onChange={(e) => handleNumberChange(e, "age")}
                    disabled={!isEditing}
                  />
                </div>
                <div style={fieldStyle}>
                  <label style={labelStyle}>Số điện thoại</label>
                  <input
                    style={inputStyle}
                    type="tel"
                    name="phoneNumber"
                    placeholder="0987 654 321"
                    value={profile.phoneNumber}
                    onChange={handleChange}
                    disabled={!isEditing}
                  />
                </div>
                <div style={fieldStyle}>
                  <label style={labelStyle}>Địa chỉ</label>
                  <input
                    style={inputStyle}
                    type="text"
                    name="address"
                    placeholder="Số nhà, đường, quận, thành phố"
                    value={profile.address}
                    onChange={handleChange}
                    disabled={!isEditing}
                  />
                </div>
                <div style={fieldStyle}>
                  <label style={labelStyle}>Ngày sinh</label>
                  <input
                    style={inputStyle}
                    type="date"
                    name="dateOfBirth"
                    value={profile.dateOfBirth}
                    onChange={handleChange}
                    disabled={!isEditing}
                  />
                </div>
                <div style={fieldStyle}>
                  <label style={labelStyle}>Giới tính</label>
                  <select
                    style={inputStyle}
                    name="gender"
                    value={profile.gender || ""}
                    onChange={handleChange}
                    disabled={!isEditing}
                  >
                    <option value="">Chọn giới tính</option>
                    <option value="true">Nam</option>
                    <option value="false">Nữ</option>
                  </select>
                </div>
              </div>
              {isEditing && (
                <div style={actionsStyle}>
                  <button
                    type="button"
                    style={buttonSecondary}
                    onClick={() => {
                      setIsEditing(false); // Thoát chế độ chỉnh sửa mà không reset dữ liệu
                    }}
                  >
                    Hủy
                  </button>
                  <button type="submit" style={buttonPrimary}>
                    Lưu thay đổi
                  </button>
                </div>
              )}
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};
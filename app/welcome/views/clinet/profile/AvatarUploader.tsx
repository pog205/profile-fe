import { useRef, useState } from "react";

interface AvatarUploaderProps {
    username: string;
    onUsernameChange: (value: string) => void;
    onImageChange?: (file: File | null) => void;
}

const wrapperStyle: React.CSSProperties = {
    display: "flex",
    alignItems: "center",
    gap: 16,
};

const avatarStyle: React.CSSProperties = {
    width: 120,
    height: 120,
    borderRadius: "50%",
    overflow: "hidden",
    border: "2px solid #e5e7eb",
    boxShadow: "0 6px 16px rgba(0,0,0,.15)",
    flexShrink: 0,
    position: "relative",
};

const usernameStyle: React.CSSProperties = {
    fontSize: 18,
    fontWeight: 700,
};

const uploadBadgeStyle: React.CSSProperties = {
    position: "absolute",
    right: 0,
    bottom: 0,
    width: 36,
    height: 36,
    borderRadius: "50%",
    background: "#ffffff",
    border: "1px solid #d1d5db",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    cursor: "pointer",
    boxShadow: "0 2px 6px rgba(0,0,0,.15)",
};

export const AvatarUploader = ({ username, onUsernameChange, onImageChange }: AvatarUploaderProps) => {
    const [preview, setPreview] = useState<string | null>(null);
    const inputRef = useRef<HTMLInputElement | null>(null);

    const handlePick = () => inputRef.current?.click();

    const handleFile = (file: File | null) => {
        if (!file) {
            setPreview(null);
            onImageChange?.(null);
            return;
        }

        const isImage = file.type.startsWith("image/");
        const isLt5Mb = file.size <= 5 * 1024 * 1024;
        if (!isImage || !isLt5Mb) {
            alert("Chỉ chấp nhận ảnh dung lượng ≤ 5MB.");
            return;
        }
        const url = URL.createObjectURL(file);
        setPreview(url);
        onImageChange?.(file);
    };

    return (
        <div style={wrapperStyle}>
            <div style={avatarStyle}>
                <img
                    src={preview || "https://ui-avatars.com/api/?name=User&background=312e81&color=fff"}
                    alt="avatar"
                    style={{ width: "100%", height: "100%", objectFit: "cover" }}
                />
                <div style={uploadBadgeStyle} onClick={handlePick} aria-label="Upload avatar">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M12 5v14M5 12h14" stroke="#111827" strokeWidth="2" strokeLinecap="round"/>
                    </svg>
                </div>
            </div>
            <input
                ref={inputRef}
                type="file"
                accept="image/*"
                hidden
                onChange={(e) => handleFile(e.target.files?.[0] ?? null)}
            />
        </div>
    );
};

export default AvatarUploader;



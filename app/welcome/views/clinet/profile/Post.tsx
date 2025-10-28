const wrapper: React.CSSProperties = {
    maxWidth: 1180,
    margin: "24px auto",
    padding: 24,
    background: "#ffffff",
    borderRadius: 12,
    boxShadow: "0 8px 24px rgba(0,0,0,.08)",
};

export const Post = () => {
    return (
        <div style={wrapper}>
            <h2 style={{ margin: 0 }}>Post page</h2>
            <p>Trang bài viết đang trống. Hãy thêm nội dung sau.</p>
        </div>
    );
};

export default Post;
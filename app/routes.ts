import { type RouteConfig, index, route } from "@react-router/dev/routes";

export default [
  index("routes/home.tsx"),
  route("login", "routes/login.tsx"),
  route("admin/dashboard", "routes/admin/dashboard.tsx"),
  route("user", "routes/user.tsx"),
  route("admin", "routes/admin.tsx"),
  route("admin/users", "routes/admin/users.tsx"),
  route("unauthorized", "routes/unauthorized.tsx"),
  route("infor", "routes/infor.tsx"), // Thêm route cho Infor
  route("post", "routes/post.tsx"),
] satisfies RouteConfig;

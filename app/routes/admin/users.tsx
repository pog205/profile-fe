import React from "react";
import ProtectedRoute from "../../components/ProtectedRoute";
import AdminLayout from "../../welcome/views/admin/AdminLayout";
import User from "../../welcome/views/admin/User";

export default function AdminUsersRoute() {
  return (
    <ProtectedRoute requiredRoles={['ADMIN']}>
      <AdminLayout title="Quản lý Users">
        <User />
      </AdminLayout>
    </ProtectedRoute>
  );
}

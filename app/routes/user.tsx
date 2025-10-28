import User from "../welcome/views/admin/User";
import ProtectedRoute from "../components/ProtectedRoute";

export default function UserPage() {
    return (
        <ProtectedRoute>
            <User />
        </ProtectedRoute>
    );
}
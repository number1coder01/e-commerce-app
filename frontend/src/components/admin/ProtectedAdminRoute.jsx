import { Navigate, Outlet } from "react-router";

export default function ProtectedAdminRoute() {
    const userRole = localStorage.getItem("userRole");

    // If not admin, kick back to home
    if (userRole !== "admin") {
        return <Navigate to="/" replace />;
    }

    return <Outlet />;
}

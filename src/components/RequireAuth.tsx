// components/RequireAuth.tsx
import { Navigate, Outlet, useLocation } from "react-router-dom";
import { auth } from "../auth/auth";

export default function RequireAuth({ requiredRole }: { requiredRole?: string }) {
    const location = useLocation();

    if (!auth.isAuthenticated()) {
        return <Navigate to="/admin/login" replace state={{ from: location }} />;
    }
    if (requiredRole && !auth.hasRole(requiredRole)) {
        return <Navigate to="/403" replace />;
    }
    return <Outlet />;
}

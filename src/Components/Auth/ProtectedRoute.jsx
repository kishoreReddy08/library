import { Navigate, useLocation } from "react-router-dom";
import { useAuth } from "../../context/useAuth.js";

export default function ProtectedRoute({ requiredRole, children }) {
    const { user } = useAuth();
    const location = useLocation();

    if (!user) {
        return <Navigate to="/login" state={{ from: location.pathname }} replace />;
    }

    if (requiredRole && !user.roles.includes(requiredRole)) {
        return (
            <div style={{ padding: "60px 20px", textAlign: "center", fontFamily: "Poppins, sans-serif" }}>
                <h2>Forbidden</h2>
                <p>Your account does not have access to this page.</p>
            </div>
        );
    }

    return children;
}

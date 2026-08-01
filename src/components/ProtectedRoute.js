import { Navigate } from "react-router-dom";
import { getCurrentUser } from "../utils/auth";

function ProtectedRoute({ children, roles }) {

    const user = getCurrentUser();

    // User is not logged in
    if (!user) {
        return <Navigate to="/" replace />;
    }

    // User does not have the required role
    if (roles && !roles.includes(user.role)) {
        return <Navigate to="/unauthorized" replace />;
    }

    // User is authorized
    return children;
}

export default ProtectedRoute;
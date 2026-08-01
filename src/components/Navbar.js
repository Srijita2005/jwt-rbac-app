import { Link, useLocation, useNavigate } from "react-router-dom";
import { getCurrentUser, logout } from "../utils/auth";

function Navbar() {
    const user = getCurrentUser();
    const location = useLocation();
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate("/");
    };

    return (
        <div className="sidebar">
            <div>

                <div className="logo">
                    <h1>🔐 SecureApp</h1>
                    <p>JWT + RBAC System</p>
                </div>

                <div className="menu">

                    <Link
                        to="/dashboard"
                        className={location.pathname === "/dashboard" ? "active" : ""}
                    >
                        🏠 Dashboard
                    </Link>

                    {user?.role === "Admin" && (
                        <Link
                            to="/admin"
                            className={location.pathname === "/admin" ? "active" : ""}
                        >
                            👑 Admin
                        </Link>
                    )}

                    {user?.role === "Editor" && (
                        <Link
                            to="/editor"
                            className={location.pathname === "/editor" ? "active" : ""}
                        >
                            ✍️ Editor
                        </Link>
                    )}

                    {user?.role === "Viewer" && (
                        <Link
                            to="/viewer"
                            className={location.pathname === "/viewer" ? "active" : ""}
                        >
                            📖 Viewer
                        </Link>
                    )}

                </div>

            </div>

            <div className="user-box">

                <h3>👤 {user?.username}</h3>

                <p>{user?.role}</p>

                <button onClick={handleLogout}>
                    🚪 Logout
                </button>

            </div>
        </div>
    );
}

export default Navbar;
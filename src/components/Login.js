import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { login } from "../utils/auth";

function Login() {
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");

    const navigate = useNavigate();

    const handleLogin = (e) => {
        e.preventDefault();

        const success = login(username, password);

        if (!success) {
            setError("Invalid Username or Password");
            return;
        }

        const user = JSON.parse(atob(localStorage.getItem("token")));

        if (user.role === "Admin") {
            navigate("/admin");
        } else if (user.role === "Editor") {
            navigate("/editor");
        } else if (user.role === "Viewer") {
            navigate("/viewer");
        } else {
            navigate("/dashboard");
        }
    };

    return (
        <div className="container">
            <div className="card login-box">

                <h1>🔐 JWT Authentication</h1>

                <p>
                    Login to access the Role-Based Access Control Dashboard.
                </p>

                {error && (
                    <p className="error">{error}</p>
                )}

                <form onSubmit={handleLogin}>

                    <input
                        type="text"
                        placeholder="Username"
                        value={username}
                        onChange={(e) =>
                            setUsername(e.target.value)
                        }
                        required
                    />

                    <input
                        type="password"
                        placeholder="Password"
                        value={password}
                        onChange={(e) =>
                            setPassword(e.target.value)
                        }
                        required
                    />

                    <button type="submit">
                        Login
                    </button>

                </form>

                <br />

                <h3>Demo Accounts</h3>

                <table>

                    <thead>

                    <tr>
                        <th>Username</th>
                        <th>Password</th>
                        <th>Role</th>
                    </tr>

                    </thead>

                    <tbody>

                    <tr>
                        <td>admin</td>
                        <td>123</td>
                        <td>Admin</td>
                    </tr>

                    <tr>
                        <td>editor</td>
                        <td>123</td>
                        <td>Editor</td>
                    </tr>

                    <tr>
                        <td>viewer</td>
                        <td>123</td>
                        <td>Viewer</td>
                    </tr>

                    </tbody>

                </table>

            </div>
        </div>
    );
}

export default Login;
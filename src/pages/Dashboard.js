import Navbar from "../components/Navbar";
import { getCurrentUser } from "../utils/auth";

function Dashboard() {

    const user = getCurrentUser();

    return (

        <div className="page-layout">

            <Navbar />

            <div className="main-content">

                <div className="card">

                    <h1>🏠 Dashboard</h1>

                    <p className="success">
                        Welcome, {user.username}! You have successfully logged in.
                    </p>

                    <div className="dashboard-grid">

                        <div className="info-card">
                            <h3>👤 Username</h3>
                            <h2>{user.username}</h2>
                        </div>

                        <div className="info-card">
                            <h3>🛡 Role</h3>
                            <h2>{user.role}</h2>
                        </div>

                        <div className="info-card">
                            <h3>✅ Status</h3>
                            <h2>Active</h2>
                        </div>

                    </div>

                    <div className="section">

                        <h2>👤 User Information</h2>

                        <table>

                            <thead>

                            <tr>
                                <th>Property</th>
                                <th>Value</th>
                            </tr>

                            </thead>

                            <tbody>

                            <tr>
                                <td>Username</td>
                                <td>{user.username}</td>
                            </tr>

                            <tr>
                                <td>Role</td>
                                <td>{user.role}</td>
                            </tr>

                            <tr>
                                <td>Authentication</td>
                                <td>JWT Token</td>
                            </tr>

                            <tr>
                                <td>Access</td>
                                <td>Authorized</td>
                            </tr>

                            </tbody>

                        </table>

                    </div>

                    <div className="section">

                        <h2>📌 Session Information</h2>

                        <ul>

                            <li>✔ Secure JWT Authentication</li>

                            <li>✔ Role-Based Access Control</li>

                            <li>✔ Protected Routes Enabled</li>

                            <li>✔ React Router Navigation</li>

                            <li>✔ Local Storage Session</li>

                        </ul>

                    </div>

                    <div className="section">

                        <h2>🚀 Features Available</h2>

                        <ul>

                            <li>🔐 Secure Login</li>

                            <li>🛡 Role-Based Authorization</li>

                            <li>📊 Dashboard Analytics</li>

                            <li>⚡ Protected Components</li>

                            <li>📱 Responsive Design</li>

                        </ul>

                    </div>

                </div>

            </div>

        </div>

    );

}

export default Dashboard;
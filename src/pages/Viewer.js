import Navbar from "../components/Navbar";

function Viewer() {
    return (
        <div className="page-layout">

            <Navbar />

            <div className="main-content">

                <div className="card">

                    <h1>📖 Viewer Dashboard</h1>

                    <p className="success">
                        Welcome! You have read-only access to the application.
                    </p>

                    <div className="dashboard-grid">

                        <div className="info-card">
                            <h3>📚 Articles</h3>
                            <h2>96</h2>
                        </div>

                        <div className="info-card">
                            <h3>📂 Resources</h3>
                            <h2>25</h2>
                        </div>

                        <div className="info-card">
                            <h3>🔔 Notifications</h3>
                            <h2>8</h2>
                        </div>

                    </div>

                    <div className="section">

                        <h2>📚 Available Resources</h2>

                        <ul>

                            <li>✔ Read Published Articles</li>

                            <li>✔ Browse Knowledge Base</li>

                            <li>✔ View Dashboard Information</li>

                            <li>✔ Access Public Reports</li>

                            <li>✔ Read Notifications</li>

                        </ul>

                    </div>

                    <div className="section">

                        <h2>👤 Profile Summary</h2>

                        <table>

                            <thead>

                            <tr>
                                <th>Property</th>
                                <th>Value</th>
                            </tr>

                            </thead>

                            <tbody>

                            <tr>
                                <td>Role</td>
                                <td>Viewer</td>
                            </tr>

                            <tr>
                                <td>Access Level</td>
                                <td>Read Only</td>
                            </tr>

                            <tr>
                                <td>Authentication</td>
                                <td>JWT Verified</td>
                            </tr>

                            <tr>
                                <td>Protected Route</td>
                                <td>Enabled</td>
                            </tr>

                            </tbody>

                        </table>

                    </div>

                    <div className="section">

                        <h2>📖 Reading Activity</h2>

                        <table>

                            <thead>

                            <tr>
                                <th>Activity</th>
                                <th>Status</th>
                            </tr>

                            </thead>

                            <tbody>

                            <tr>
                                <td>View Articles</td>
                                <td>Completed</td>
                            </tr>

                            <tr>
                                <td>Read Documentation</td>
                                <td>Completed</td>
                            </tr>

                            <tr>
                                <td>Browse Dashboard</td>
                                <td>Completed</td>
                            </tr>

                            <tr>
                                <td>View Reports</td>
                                <td>Completed</td>
                            </tr>

                            </tbody>

                        </table>

                    </div>

                    <div className="section">

                        <h2>⭐ Viewer Permissions</h2>

                        <p>
                            The <strong>Viewer</strong> role provides read-only access to the
                            application. Users can browse articles, read reports, view
                            dashboards, and access published content. They cannot create,
                            edit, delete, or manage any system resources. This demonstrates
                            the lowest permission level in a Role-Based Access Control (RBAC)
                            system.
                        </p>

                    </div>

                </div>

            </div>

        </div>
    );
}

export default Viewer;
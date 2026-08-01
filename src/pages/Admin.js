import Navbar from "../components/Navbar";

function Admin() {
    return (
        <div className="page-layout">

            <Navbar />

            <div className="main-content">

                <div className="card">

                    <h1>👑 Administrator Dashboard</h1>

                    <p className="success">
                        Welcome Administrator! You have full system access.
                    </p>

                    <div className="dashboard-grid">

                        <div className="info-card">
                            <h3>👥 Total Users</h3>
                            <h2>250</h2>
                        </div>

                        <div className="info-card">
                            <h3>🛡 Active Roles</h3>
                            <h2>3</h2>
                        </div>

                        <div className="info-card">
                            <h3>⚙ Services</h3>
                            <h2>12</h2>
                        </div>

                    </div>

                    <div className="section">

                        <h2>👥 User Management</h2>

                        <table>

                            <thead>

                            <tr>
                                <th>Username</th>
                                <th>Role</th>
                                <th>Status</th>
                            </tr>

                            </thead>

                            <tbody>

                            <tr>
                                <td>admin</td>
                                <td>Administrator</td>
                                <td>Active</td>
                            </tr>

                            <tr>
                                <td>editor</td>
                                <td>Editor</td>
                                <td>Active</td>
                            </tr>

                            <tr>
                                <td>viewer</td>
                                <td>Viewer</td>
                                <td>Active</td>
                            </tr>

                            </tbody>

                        </table>

                    </div>

                    <div className="section">

                        <h2>🔐 Security Management</h2>

                        <ul>

                            <li>✔ Manage User Accounts</li>

                            <li>✔ Assign User Roles</li>

                            <li>✔ Reset Passwords</li>

                            <li>✔ Configure Permissions</li>

                            <li>✔ Monitor Login Activity</li>

                        </ul>

                    </div>

                    <div className="section">

                        <h2>📊 System Overview</h2>

                        <table>

                            <thead>

                            <tr>
                                <th>Service</th>
                                <th>Status</th>
                            </tr>

                            </thead>

                            <tbody>

                            <tr>
                                <td>Authentication Server</td>
                                <td>Running</td>
                            </tr>

                            <tr>
                                <td>Database</td>
                                <td>Connected</td>
                            </tr>

                            <tr>
                                <td>JWT Authentication</td>
                                <td>Enabled</td>
                            </tr>

                            <tr>
                                <td>RBAC Module</td>
                                <td>Active</td>
                            </tr>

                            </tbody>

                        </table>

                    </div>

                    <div className="section">

                        <h2>⭐ Administrator Permissions</h2>

                        <p>
                            The <strong>Administrator</strong> has complete control over the
                            system. This role can manage users, assign roles, monitor
                            authentication, configure permissions, access system settings,
                            and view administrative reports. It demonstrates the highest
                            level of Role-Based Access Control (RBAC).
                        </p>

                    </div>

                </div>

            </div>

        </div>
    );
}

export default Admin;
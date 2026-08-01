import Navbar from "../components/Navbar";

function Editor() {
    return (
        <div className="page-layout">

            <Navbar />

            <div className="main-content">

                <div className="card">

                    <h1>✍️ Editor Dashboard</h1>

                    <p className="success">
                        Welcome Editor! You can create, edit and manage content.
                    </p>

                    <div className="dashboard-grid">

                        <div className="info-card">
                            <h3>📝 Drafts</h3>
                            <h2>18</h2>
                        </div>

                        <div className="info-card">
                            <h3>📄 Articles</h3>
                            <h2>56</h2>
                        </div>

                        <div className="info-card">
                            <h3>✅ Published</h3>
                            <h2>41</h2>
                        </div>

                    </div>

                    <div className="section">

                        <h2>📝 Content Management</h2>

                        <table>

                            <thead>

                            <tr>
                                <th>Content</th>
                                <th>Status</th>
                                <th>Last Updated</th>
                            </tr>

                            </thead>

                            <tbody>

                            <tr>
                                <td>React Authentication Guide</td>
                                <td>Published</td>
                                <td>Today</td>
                            </tr>

                            <tr>
                                <td>JWT Security Basics</td>
                                <td>Draft</td>
                                <td>Yesterday</td>
                            </tr>

                            <tr>
                                <td>RBAC Documentation</td>
                                <td>Review</td>
                                <td>2 Days Ago</td>
                            </tr>

                            </tbody>

                        </table>

                    </div>

                    <div className="section">

                        <h2>🛠 Editorial Tools</h2>

                        <ul>

                            <li>✔ Create New Articles</li>

                            <li>✔ Edit Existing Content</li>

                            <li>✔ Save Drafts</li>

                            <li>✔ Submit Articles for Review</li>

                            <li>✔ Publish Approved Content</li>

                        </ul>

                    </div>

                    <div className="section">

                        <h2>📊 Content Statistics</h2>

                        <table>

                            <thead>

                            <tr>
                                <th>Category</th>
                                <th>Total</th>
                            </tr>

                            </thead>

                            <tbody>

                            <tr>
                                <td>Draft Articles</td>
                                <td>18</td>
                            </tr>

                            <tr>
                                <td>Published Articles</td>
                                <td>41</td>
                            </tr>

                            <tr>
                                <td>Pending Review</td>
                                <td>7</td>
                            </tr>

                            <tr>
                                <td>Total Articles</td>
                                <td>66</td>
                            </tr>

                            </tbody>

                        </table>

                    </div>

                    <div className="section">

                        <h2>⭐ Editor Permissions</h2>

                        <p>
                            The <strong>Editor</strong> role is responsible for creating,
                            editing, reviewing, and publishing content. Editors can manage
                            articles and documents but cannot access administrative settings
                            or modify user roles. This demonstrates the medium-level access
                            permissions in a Role-Based Access Control (RBAC) system.
                        </p>

                    </div>

                </div>

            </div>

        </div>
    );
}

export default Editor;
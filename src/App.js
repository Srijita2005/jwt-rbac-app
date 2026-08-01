import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

import Login from "./components/Login";
import ProtectedRoute from "./components/ProtectedRoute";

import Dashboard from "./pages/Dashboard";
import Admin from "./pages/Admin";
import Editor from "./pages/Editor";
import Viewer from "./pages/Viewer";
import Unauthorized from "./pages/Unauthorized";

function App() {
    return (
        <BrowserRouter>
            <Routes>

                {/* Login */}
                <Route path="/" element={<Login />} />

                {/* Dashboard */}
                <Route
                    path="/dashboard"
                    element={
                        <ProtectedRoute roles={["Admin", "Editor", "Viewer"]}>
                            <Dashboard />
                        </ProtectedRoute>
                    }
                />

                {/* Admin */}
                <Route
                    path="/admin"
                    element={
                        <ProtectedRoute roles={["Admin"]}>
                            <Admin />
                        </ProtectedRoute>
                    }
                />

                {/* Editor */}
                <Route
                    path="/editor"
                    element={
                        <ProtectedRoute roles={["Editor"]}>
                            <Editor />
                        </ProtectedRoute>
                    }
                />

                {/* Viewer */}
                <Route
                    path="/viewer"
                    element={
                        <ProtectedRoute roles={["Viewer"]}>
                            <Viewer />
                        </ProtectedRoute>
                    }
                />

                {/* Unauthorized */}
                <Route
                    path="/unauthorized"
                    element={<Unauthorized />}
                />

                {/* Default Route */}
                <Route
                    path="*"
                    element={<Navigate to="/" replace />}
                />

            </Routes>
        </BrowserRouter>
    );
}

export default App;
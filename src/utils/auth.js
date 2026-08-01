// =======================================================
// Mock JWT Authentication & Role-Based Access Control
// =======================================================

// Demo Users
export const users = [
    {
        username: "admin",
        password: "123",
        role: "Admin",
    },
    {
        username: "editor",
        password: "123",
        role: "Editor",
    },
    {
        username: "viewer",
        password: "123",
        role: "Viewer",
    },
];

// Login Function
export function login(username, password) {
    const user = users.find(
        (u) =>
            u.username === username &&
            u.password === password
    );

    if (!user) {
        return false;
    }

    // Create Mock JWT Token
    const token = btoa(JSON.stringify(user));

    localStorage.setItem("token", token);

    return true;
}

// Logout Function
export function logout() {
    localStorage.removeItem("token");
}

// Get Logged-in User
export function getCurrentUser() {
    const token = localStorage.getItem("token");

    if (!token) {
        return null;
    }

    try {
        return JSON.parse(atob(token));
    } catch (error) {
        return null;
    }
}

// Check if User is Logged In
export function isAuthenticated() {
    return localStorage.getItem("token") !== null;
}

// Get Current User Role
export function getUserRole() {
    const user = getCurrentUser();

    return user ? user.role : null;
}
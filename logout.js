// Enhanced logout handler with role-based redirects
function handleLogout() {
    const currentUser = localStorage.getItem("currentUser");
    
    if (!currentUser) {
        window.location.href = "login.html";
        return;
    }
    
    const user = JSON.parse(currentUser);
    localStorage.removeItem("currentUser");
    
    // Role-based redirect
    if (user.role === "admin") {
        window.location.href = "admin.html";
    } else {
        window.location.href = "login.html";
    }
}

// Global logout function for all pages
function logout() {
    handleLogout();
}

// Enhanced logout with confirmation
function logoutWithConfirmation() {
    const currentUser = localStorage.getItem("currentUser");
    if (!currentUser) {
        window.location.href = "login.html";
        return;
    }
    
    const user = JSON.parse(currentUser);
    const userType = user.role === "admin" ? "Admin" : "Voter";
    
    if (confirm(`Are you sure you want to logout as ${userType}?`)) {
        localStorage.removeItem("currentUser");
        
        if (user.role === "admin") {
            window.location.href = "admin.html";
        } else {
            window.location.href = "login.html";
        }
    }
}

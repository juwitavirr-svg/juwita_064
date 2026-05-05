function loginAdmin() {
    const username = document.getElementById("adminUsername").value;
    const password = document.getElementById("adminPassword").value;

    if (username === "admin" && password === "juju123") {
        localStorage.setItem("adminLogin", "true");
        alert("Login berhasil");
        window.location.href = "review.html";
    } else {
        alert("Username atau password salah");
    }
}

function logoutAdmin() {
    localStorage.removeItem("adminLogin");
    alert("Logout berhasil");
    location.reload();
}
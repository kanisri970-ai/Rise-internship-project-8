// Check Login Status
if (localStorage.getItem("loggedIn") !== "true") {
    window.location.href = "login.html";
}

// Display User Name
const user = JSON.parse(localStorage.getItem("user"));

if (user) {
    document.getElementById("username").innerText = user.name;
}

// Logout
document.getElementById("logoutBtn").addEventListener("click", () => {

    localStorage.removeItem("loggedIn");

    alert("Logged Out Successfully!");

    window.location.href = "login.html";

});
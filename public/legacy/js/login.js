document.getElementById("loginForm").addEventListener("submit", function(event) {
    event.preventDefault();

    const role = document.getElementById("role").value;
    const username = document.getElementById("username").value.trim().toLowerCase();
    const password = document.getElementById("password").value;
    const pages = { customer: "customer.html", owner: "owner.html", stock: "stock-manager.html", transport: "transport-manager.html" };

    if (!role || !username || !password) { alert("Please fill all the fields."); return; }

    let valid = false;
    if (role === "customer") {
        let customer = null;
        try { customer = JSON.parse(localStorage.getItem("customerDetails") || "null"); } catch (e) { customer = null; }
        valid = !!customer && (username === String(customer.email || "").trim().toLowerCase() || username === String(customer.mobile || "").trim().toLowerCase()) && password === customer.password;
    } else {
        const demoCredentials = {
            owner: { username: "admin", password: "admin123" },
            stock: { username: "stock", password: "stock123" },
            transport: { username: "transport", password: "transport123" }
        };
        const expected = demoCredentials[role];
        valid = !!expected && username === expected.username && password === expected.password;
    }

    if (!valid) {
        alert(role === "customer" ? "Invalid customer email/mobile or password. Register first if you do not have an account." : "Invalid username or password. Please use the demo login details shown below the form.");
        return;
    }
    localStorage.setItem("tirumalaLoggedIn", role);
    window.location.href = pages[role];
});

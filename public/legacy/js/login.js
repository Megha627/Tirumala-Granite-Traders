
document.getElementById("loginForm").addEventListener("submit", function(event) {
    event.preventDefault();

    const role = document.getElementById("role").value;
    const username = document.getElementById("username").value.trim().toLowerCase();
    const password = document.getElementById("password").value;

    const pages = {
        customer: "/legacy/customer-dashboard.html",
        owner: "/legacy/owner.html",
        stock: "/legacy/stock-manager.html",
        transport: "/legacy/transport-manager.html"
    };

    if (!role || !username || !password) {
        alert("Please fill all the fields.");
        return;
    }

    let valid = false;

    if (role === "customer") {
        let customer = null;

        try {
            customer = JSON.parse(localStorage.getItem("customerDetails") || "null");
        } catch (e) {
            customer = null;
        }

        valid = !!customer &&
            (username === String(customer.email || "").trim().toLowerCase() ||
             username === String(customer.mobile || "").trim().toLowerCase()) &&
            password === customer.password;

    } else {
        const demoCredentials = {
            owner: { username: "admin", password: "admin123" },
            stock: { username: "stock", password: "stock123" },
            transport: { username: "transport", password: "transport123" }
        };

        const expected = demoCredentials[role];
        valid = !!expected &&
            username === expected.username &&
            password === expected.password;
    }

    if (!valid) {
        alert("Invalid username or password. Please check your login details.");
        return;
    }

    localStorage.setItem("tirumalaLoggedIn", role);
    window.location.href = pages[role];
});

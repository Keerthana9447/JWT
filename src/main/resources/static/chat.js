let currentUser = null;
let jwtToken = null;

function register() {
    const username = document.getElementById("regUsername").value.trim();
    const password = document.getElementById("regPassword").value.trim();
    const msg = document.getElementById("msgRegister");

    if (!username || !password) {
        msg.textContent = "Username and password required!";
        msg.style.color = "red";
        return;
    }

    fetch("http://localhost:8080/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password })
    })
    .then(async response => {
        if (!response.ok) throw new Error(await response.text());
        return response.text(); // backend returns plain text
    })
    .then(() => {
        msg.textContent = "Registration successful! You can now login.";
        msg.style.color = "green";

        document.getElementById("regUsername").value = "";
        document.getElementById("regPassword").value = "";

        showTab("login");
    })
    .catch(err => {
        msg.textContent = err.message;
        msg.style.color = "red";
    });
}

function login() {
    const username = document.getElementById("loginUsername").value.trim();
    const password = document.getElementById("loginPassword").value.trim();
    const msg = document.getElementById("msgLogin");

    if (!username || !password) {
        msg.textContent = "Username and password required!";
        msg.style.color = "red";
        return;
    }

    fetch("http://localhost:8080/api/auth/login", { // ✅ corrected endpoint
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password })
    })
    .then(async response => {
        if (!response.ok) throw new Error(await response.text());
        return response.json();
    })
    .then(data => {
        currentUser = data.username;
        jwtToken = data.token;

        msg.style.color = "green";
        msg.textContent = "Login successful! Welcome " + currentUser;

        document.getElementById("loginSection").style.display = "none";
        document.getElementById("chatSection").style.display = "block";

        loadMessages();
        setInterval(loadMessages, 2000);
    })
    .catch(err => {
        msg.style.color = "red";
        msg.textContent = err.message;
    });
}

function loadMessages() {
    fetch("http://localhost:8080/chat/messages", {
        headers: { "Authorization": "Bearer " + jwtToken }
    })
    .then(res => {
        if (!res.ok) throw new Error("Unauthorized or failed to load messages");
        return res.json();
    })
    .then(messages => {
        const chatBox = document.getElementById("chatBox");
        chatBox.innerHTML = "";
        messages.forEach(m => {
            const div = document.createElement("div");
            div.className = "message";
            div.textContent = `[${m.timestamp}] ${m.sender}: ${m.content}`;
            chatBox.appendChild(div);
        });
        chatBox.scrollTop = chatBox.scrollHeight;
    })
    .catch(err => {
        console.error(err);
    });
}

function sendMessage() {
    const content = document.getElementById("message").value.trim();
    if (!currentUser || !content) {
        alert("Login first and type a message!");
        return;
    }

    fetch("http://localhost:8080/chat/send", {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            "Authorization": "Bearer " + jwtToken
        },
        body: JSON.stringify({ sender: currentUser, content })
    })
    .then(res => {
        if (!res.ok) throw new Error("Unauthorized or failed to send message");
        return res.json();
    })
    .then(() => {
        document.getElementById("message").value = "";
        loadMessages();
    })
    .catch(err => {
        console.error(err);
    });
}

function logout() {
    currentUser = null;
    jwtToken = null;
    document.getElementById("chatSection").style.display = "none";
    showTab("login");
}

function showTab(tab) {
    const registerTab = document.getElementById("registerTab");
    const loginTab = document.getElementById("loginTab");
    const registerSection = document.getElementById("registerSection");
    const loginSection = document.getElementById("loginSection");

    if (tab === "register") {
        registerSection.style.display = "block";
        loginSection.style.display = "none";
        registerTab.classList.add("active");
        loginTab.classList.remove("active");
    } else {
        registerSection.style.display = "none";
        loginSection.style.display = "block";
        loginTab.classList.add("active");
        registerTab.classList.remove("active");
    }
}

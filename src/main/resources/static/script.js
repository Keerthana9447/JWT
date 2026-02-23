let currentUser = null;

function login() {
    const username = document.getElementById("loginUsername").value.trim();
    const password = document.getElementById("loginPassword").value.trim();
    const msg = document.getElementById("msgLogin");

    if (!username || !password) {
        msg.textContent = "Username and password required!";
        msg.style.color = "red";
        return;
    }

    fetch("http://localhost:8080/login", {
        method: "POST",
        headers: {"Content-Type": "application/json"},
        body: JSON.stringify({ username, password })
    })
    .then(async response => {
        if (!response.ok) throw new Error(await response.text());
        return response.json();
    })
    .then(data => {
        currentUser = data.username;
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
    fetch("http://localhost:8080/chat/messages")
    .then(res => res.json())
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
        headers: {"Content-Type": "application/json"},
        body: JSON.stringify({ sender: currentUser, content })
    })
    .then(res => res.json())
    .then(() => {
        document.getElementById("message").value = "";
        loadMessages();
    });
}

function logout() {
    currentUser = null;
    document.getElementById("chatSection").style.display = "none";
    document.getElementById("loginSection").style.display = "block";
    document.getElementById("msgLogin").textContent = "Logged out.";
    document.getElementById("msgLogin").style.color = "yellow";
}

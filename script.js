const ADMIN_USER = "admin";
const ADMIN_PASS = "12345";

/* ===== COVER PAGE ===== */
function enterSite() {
    document.getElementById("coverPage").style.display = "none";
    document.getElementById("mainContent").style.display = "block";
    document.getElementById("roleSelect").style.display = "block";
}

/* ===== UI CONTROL ===== */
function hideAll() {
    [
        "roleSelect",
        "studentLogin",
        "adminLogin",
        "studentPanel",
        "adminPanel"
    ].forEach(id => {
        const el = document.getElementById(id);
        if (el) el.style.display = "none";
    });
}

function showStudentLogin() {
    hideAll();
    document.getElementById("studentLogin").style.display = "block";
}

function showAdminLogin() {
    hideAll();
    document.getElementById("adminLogin").style.display = "block";
}

function back() {
    hideAll();
    document.getElementById("roleSelect").style.display = "block";
}

function logout() {
    back();
}

/* ===== LOGIN ===== */
function studentLogin() {
    hideAll();
    document.getElementById("studentPanel").style.display = "block";
    loadNotices(false);
}

function adminLogin() {
    const user = document.getElementById("adminUser").value;
    const pass = document.getElementById("adminPass").value;

    if (user === ADMIN_USER && pass === ADMIN_PASS) {
        hideAll();
        document.getElementById("adminPanel").style.display = "block";
        loadNotices(true);
    } else {
        alert("Invalid Admin Credentials");
    }
}

/* ===== NOTICE LOGIC (BACKEND BASED) ===== */

// Load notices (Student & Admin)
async function loadNotices(isAdmin) {
    const res = await fetch("/api/notices");
    const notices = await res.json();

    const box = isAdmin
        ? document.getElementById("adminNotices")
        : document.getElementById("studentNotices");

    box.innerHTML = "";

    notices.forEach((n, i) => {
        const div = document.createElement("div");
        div.className = "notice " + (n.type === "urgent" ? "red" : "green");
        div.innerHTML = `<h3>${n.title}</h3><p>${n.message}</p>`;

        if (isAdmin) {
            const btn = document.createElement("button");
            btn.innerText = "Delete";
            btn.onclick = () => deleteNotice(i);
            div.appendChild(btn);
        }

        box.appendChild(div);
    });
}

// Add notice (Admin)
async function addNotice() {
    const title = document.getElementById("title");
    const message = document.getElementById("message");
    const type = document.getElementById("type");

    if (!title.value || !message.value) {
        alert("Fill all fields");
        return;
    }

    await fetch("/api/notices", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
            title: title.value,
            message: message.value,
            type: type.value
        })
    });

    title.value = "";
    message.value = "";
    loadNotices(true);
}

// Delete notice (Admin)
async function deleteNotice(index) {
    await fetch(`/api/notices/${index}`, {
        method: "DELETE"
    });
    loadNotices(true);
}

// Simple Hash Function - NEVER store plain password!
function hashPassword(pass) {
  let hash = 0;
  for (let i = 0; i < pass.length; i++) {
    hash = (hash << 5) - hash + pass.charCodeAt(i);
    hash = hash & hash;
  }
  return "hashed_" + Math.abs(hash).toString(16) + "_" + pass.length;
}

function getUsers() { return JSON.parse(localStorage.getItem("oasisUsers")) || []; }
function saveUsers(users) { localStorage.setItem("oasisUsers", JSON.stringify(users)); }

// Create Demo User on first load
if (!localStorage.getItem("oasisUsers")) {
  saveUsers([{ name: "Demo User", email: "demo@oasis.com", password: hashPassword("Demo123"), createdAt: new Date().toLocaleDateString() }]);
}

// Check if already logged in - Protected Page Logic
window.onload = function() {
  const session = JSON.parse(localStorage.getItem("oasisSession"));
  if (session && session.email) {
    showDashboard(session);
  }
};

function showLogin() {
  document.getElementById("loginForm").style.display = "block";
  document.getElementById("registerForm").style.display = "none";
  document.getElementById("loginTab").classList.add("active");
  document.getElementById("registerTab").classList.remove("active");
}
function showRegister() {
  document.getElementById("loginForm").style.display = "none";
  document.getElementById("registerForm").style.display = "block";
  document.getElementById("loginTab").classList.remove("active");
  document.getElementById("registerTab").classList.add("active");
}

function togglePassword(id, el) {
  const input = document.getElementById(id);
  if (input.type === "password") { input.type = "text"; el.innerText = "🙈"; }
  else { input.type = "password"; el.innerText = "👁️"; }
}

function fillDemo() {
  document.getElementById("loginEmail").value = "demo@oasis.com";
  document.getElementById("loginPassword").value = "Demo123";
}

// Password Strength Checker
function checkStrength() {
  const pass = document.getElementById("regPassword").value;
  const fill = document.getElementById("strengthFill");
  const text = document.getElementById("strengthText");
  let score = 0;
  if (pass.length >= 8) score++;
  if (/[A-Z]/.test(pass)) score++;
  if (/[0-9]/.test(pass)) score++;
  if (/[^A-Za-z0-9]/.test(pass)) score++;

  if (pass.length === 0) { fill.style.width = "0%"; text.innerText = ""; }
  else if (score <= 1) { fill.style.width = "25%"; fill.style.background = "#e74c3c"; text.innerText = "Weak ❌"; text.style.color = "#e74c3c"; }
  else if (score === 2) { fill.style.width = "50%"; fill.style.background = "#f39c12"; text.innerText = "Medium ⚠️"; text.style.color = "#f39c12"; }
  else if (score === 3) { fill.style.width = "75%"; fill.style.background = "#3498db"; text.innerText = "Good 👍"; text.style.color = "#3498db"; }
  else { fill.style.width = "100%"; fill.style.background = "#27ae60"; text.innerText = "Strong ✅"; text.style.color = "#27ae60"; }
}

// REGISTER
function handleRegister(e) {
  e.preventDefault();
  const name = document.getElementById("regName").value.trim();
  const email = document.getElementById("regEmail").value.trim().toLowerCase();
  const pass = document.getElementById("regPassword").value;
  const confirm = document.getElementById("regConfirm").value;
  const agree = document.getElementById("agreeTerms").checked;
  let valid = true;

  // Clear errors
  ["regNameError","regEmailError","regPassError","regConfirmError","termsError"].forEach(id => document.getElementById(id).innerText = "");
  document.getElementById("regSuccess").innerText = "";

  if (name.length < 3) { document.getElementById("regNameError").innerText = "Name must be at least 3 characters!"; valid = false; }
  // Email format validation
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) { document.getElementById("regEmailError").innerText = "Please enter a valid email! e.g. ankul@gmail.com"; valid = false; }

  // Password validation
  if (pass.length < 8) { document.getElementById("regPassError").innerText = "Password must be at least 8 characters!"; valid = false; }
  else if (!/[A-Z]/.test(pass)) { document.getElementById("regPassError").innerText = "Password must contain at least 1 Uppercase letter!"; valid = false; }
  else if (!/[0-9]/.test(pass)) { document.getElementById("regPassError").innerText = "Password must contain at least 1 Number!"; valid = false; }

  // Password match validation
  if (pass !== confirm) { document.getElementById("regConfirmError").innerText = "Passwords do not match!"; valid = false; }
  if (!agree) { document.getElementById("termsError").innerText = "Please agree to Terms & Conditions!"; valid = false; }

  if (!valid) return;

  // Check if email already exists
  const users = getUsers();
  if (users.find(u => u.email === email)) {
    document.getElementById("regEmailError").innerText = "This email is already registered! Please Login.";
    return;
  }

  // Save with HASHED password
  users.push({ name: name, email: email, password: hashPassword(pass), createdAt: new Date().toLocaleDateString() });
  saveUsers(users);

  document.getElementById("regSuccess").innerText = "✅ Registered Successfully! Now Login...";
  setTimeout(() => { showLogin(); document.getElementById("loginEmail").value = email; }, 1500);
}

// LOGIN
function handleLogin(e) {
  e.preventDefault();
  const email = document.getElementById("loginEmail").value.trim().toLowerCase();
  const pass = document.getElementById("loginPassword").value;
  const remember = document.getElementById("rememberMe").checked;

  document.getElementById("loginEmailError").innerText = "";
  document.getElementById("loginPassError").innerText = "";
  document.getElementById("loginSuccess").innerText = "";

  if (!email) { document.getElementById("loginEmailError").innerText = "Please enter email!"; return; }
  if (!pass) { document.getElementById("loginPassError").innerText = "Please enter password!"; return; }

  const users = getUsers();
  const user = users.find(u => u.email === email);

  if (!user) { document.getElementById("loginEmailError").innerText = "No account found with this email! Please Register."; return; }
  if (user.password !== hashPassword(pass)) { document.getElementById("loginPassError").innerText = "Wrong password! Try again."; return; }

  // Success - Create Session
  const session = { name: user.name, email: user.email, createdAt: user.createdAt, loginTime: new Date().toLocaleString(), remember: remember };
  localStorage.setItem("oasisSession", JSON.stringify(session));
  document.getElementById("loginSuccess").innerText = "✅ Login Successful! Redirecting...";
  setTimeout(() => showDashboard(session), 1000);
}

function showDashboard(session) {
  document.getElementById("authScreen").style.display = "none";
  document.getElementById("dashboard").style.display = "block";
  document.getElementById("userName").innerText = session.name;
  document.getElementById("userFullName").innerText = session.name;
  document.getElementById("userEmail").innerText = session.email;
  document.getElementById("userSince").innerText = session.createdAt;
  document.getElementById("loginTime").innerText = session.loginTime;
  document.getElementById("userAvatar").innerText = session.name[0].toUpperCase();
}

function handleLogout() {
  if (confirm("Are you sure you want to logout?")) {
    localStorage.removeItem("oasisSession");
    location.reload();
  }
}

function forgotPassword(e) {
  e.preventDefault();
  const email = prompt("Enter your registered email to reset password:");
  if (!email) return;
  const users = getUsers();
  const user = users.find(u => u.email === email.toLowerCase().trim());
  if (!user) { alert("No account found with this email!"); return; }
  const newPass = prompt("Enter new password (Min 8 chars):");
  if (newPass && newPass.length >= 8) {
    user.password = hashPassword(newPass);
    saveUsers(users);
    alert("Password reset successful! Now login with new password.");
  } else {
    alert("Password must be at least 8 characters!");
  }
}
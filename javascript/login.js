// "Base de datos" simulada
const usersDB = [
  { email: "jalvin@23.co", password: "12345" },
  { email: "test@example.com", password: "abc123" },
  { email: "usuario@correo.com", password: "pass2025" }
];

document.getElementById("loginForm").addEventListener("submit", function(e) {
  e.preventDefault();

  const email = document.getElementById("inemail").value.trim();
  const password = document.getElementById("pwd").value.trim();

  // Buscar usuario
  const user = usersDB.find(u => u.email === email && u.password === password);

  if (user) {
    alert("✅ Login exitoso. Bienvenido " + email);
    // Aquí podrías redirigir: window.location.href = "index.html";
  } else {
    alert("❌ Usuario o contraseña incorrectos");
  }
});

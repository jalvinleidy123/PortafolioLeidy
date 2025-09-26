// Recuperar base de datos de usuarios del localStorage o iniciar vacía
let usersDB = JSON.parse(localStorage.getItem("usersDB")) || [
  { email: "jalvin@23.co", password: "12345" },
  { email: "test@example.com", password: "abc123" }
];

document.getElementById("registerForm").addEventListener("submit", function(e) {
  e.preventDefault();

  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("inemail").value.trim();
  const password = document.getElementById("pwd").value.trim();
  const password2 = document.getElementById("pwd2").value.trim();

  // Validaciones
  if (!name || !email || !password || !password2) {
    alert("⚠️ Por favor completa todos los campos");
    return;
  }

  if (password !== password2) {
    alert("❌ Las contraseñas no coinciden");
    return;
  }

  // Verificar si el email ya existe
  const existe = usersDB.find(u => u.email === email);
  if (existe) {
    alert("⚠️ Este email ya está registrado");
    return;
  }

  // Agregar nuevo usuario
  usersDB.push({ email: email, password: password });
  localStorage.setItem("usersDB", JSON.stringify(usersDB));

  alert("✅ Registro exitoso. Ahora puedes iniciar sesión");

  // Redirigir a login
  window.location.href = "login.html";
});

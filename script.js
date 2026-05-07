const form = document.getElementById("form-registro");

form.addEventListener("submit", function (e) {
  e.preventDefault();

  const nombre = document.getElementById("nombre").value.trim();
  const correo = document.getElementById("correo").value.trim();
  const password = document.getElementById("password").value;

  if (nombre === "") {
    alert("Por favor ingresa tu nombre.");
    return;
  }

  if (correo === "") {
    alert("Por favor ingresa tu correo.");
    return;
  }

  const formatoCorreo = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!formatoCorreo.test(correo)) {
    alert("El correo no tiene un formato válido.");
    return;
  }

  if (password.length < 8) {
    alert("La contraseña debe tener al menos 8 caracteres.");
    return;
  }

  alert("¡Registro exitoso!");
  form.reset();
});
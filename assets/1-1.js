const nombre = prompt("Ingrese su nombre:");
const email = prompt("Ingrese su email:");
const password = prompt("Ingrese su contraseña:");

if (!nombre || !email || !password) {
  console.log("Todos los campos son obligatorios. Por favor, complete el formulario.");
} else if (password.length < 8) {
  console.log("La contraseña debe tener al menos 8 caracteres.");
} else {
  console.log(`Registro exitoso. ¡Bienvenido, ${nombre}!`);
}
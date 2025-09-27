function calcularAumento() {
  let sueldo = parseFloat(document.getElementById("sueldo").value);
  let aumento = 0;
  let nuevoSueldo = 0;

  if (isNaN(sueldo) || sueldo <= 0) {
    document.getElementById("resultado").innerText = "Por favor, ingresa un sueldo válido.";
    return;
  }

  if (sueldo < 1000) {
    aumento = sueldo * 0.15;
  } else {
    aumento = sueldo * 0.12;
  }

  nuevoSueldo = sueldo + aumento;

  document.getElementById("resultado").innerText = 
    `Sueldo original: Q${sueldo.toFixed(2)} | Aumento: Q${aumento.toFixed(2)} | Nuevo sueldo: Q${nuevoSueldo.toFixed(2)}`;
}

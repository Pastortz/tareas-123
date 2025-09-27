function calcularDescuento() {
  let monto = parseFloat(document.getElementById("monto").value);
  let descuento = 0;

  if (monto < 500) {
    descuento = 0;
  } else if (monto >= 500 && monto <= 1000) {
    descuento = monto * 0.05;
  } else if (monto >= 1001 && monto <= 7000) {
    descuento = monto * 0.11;
  } else if (monto >= 7001 && monto <= 15000) {
    descuento = monto * 0.18;
  } else if (monto > 15000) {
    descuento = monto * 0.25;
  }

  let precioFinal = monto - descuento;

  document.getElementById("descuento").innerText = "Descuento: Q" + descuento.toFixed(2);
  document.getElementById("precioFinal").innerText = "Precio final: Q" + precioFinal.toFixed(2);
}

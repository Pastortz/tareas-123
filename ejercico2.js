function calcularFarmacia() {
  let precio = parseFloat(document.getElementById("precio").value);
  let descuento = precio * 0.10;
  let precioFinal = precio - descuento;

  document.getElementById("descuentoFarmacia").innerText = "Descuento: Q" + descuento.toFixed(2);
  document.getElementById("precioFinalFarmacia").innerText = "Precio final: Q" + precioFinal.toFixed(2);
}

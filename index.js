const productos = [
  { nombre: "Manzanas", precio: 500 },
  { nombre: "Naranjas", precio: 400 },
  { nombre: "Bananas", precio: 300 },
  { nombre: "Uvas", precio: 700 }
];

function mostrarProductos() {
  let lista = "Productos disponibles:\n";
  for (let i = 0; i < productos.length; i++) {
    lista += `${i + 1}. ${productos[i].nombre} - $${productos[i].precio}\n`;
  }
  return lista;
}

function calcularTotal(carrito) {
  let total = 0;
  for (let item of carrito) {
    total += item.subtotal;
  }
  return total;
}

alert("Bienvenido al simulador de compras");

let carrito = [];
let seguirComprando = true;

while (seguirComprando) {
  let opcion = parseInt(prompt(mostrarProductos() + "\nElige el número del producto que quieres comprar (1-4):"));

  if (opcion >= 1 && opcion <= productos.length) {
    const productoElegido = productos[opcion - 1];
    let cantidad = parseInt(prompt(`¿Cuántas ${productoElegido.nombre} quieres comprar?`));

    if (cantidad > 0) {
      const subtotal = productoElegido.precio * cantidad;
      carrito.push({
        nombre: productoElegido.nombre,
        precioUnitario: productoElegido.precio,
        cantidad: cantidad,
        subtotal: subtotal
      });
      alert(`${cantidad} ${productoElegido.nombre} agregada(s) al carrito.`);
    } else {
      alert("Debes elegir al menos 1.");
    }
  } else {
    alert("Opción inválida, intenta de nuevo.");
  }

  seguirComprando = confirm("¿Quieres agregar otro producto?");
}

if (carrito.length > 0) {
  let mensaje = "Resumen de tu compra:\n";
  for (let item of carrito) {
    mensaje += `- ${item.cantidad} x ${item.nombre} ($${item.precioUnitario} c/u) = $${item.subtotal}\n`;
  }
  const totalCompra = calcularTotal(carrito);
  mensaje += `\nTOTAL: $${totalCompra}`;

  alert(mensaje);

  console.log("Detalle de la compra:");
  for (let item of carrito) {
    console.log(`${item.cantidad} x ${item.nombre} ($${item.precioUnitario} c/u) = $${item.subtotal}`);
  }
  console.log(`TOTAL: $${totalCompra}`);
} else {
  alert("No compraste nada. ¡Hasta la próxima!");
}
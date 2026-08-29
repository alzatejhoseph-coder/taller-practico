const inventarioMaquillaje = [
      { id: 'BP01', nombre: "Base de Maquillaje Mate", categoria: "Rostro", precio: 45, stock: 10 },
      { id: 'LP02', nombre: "Labial Líquido Larga Duración", categoria: "Labios", precio: 22, stock: 2 },
      { id: 'PS03', nombre: "Paleta de Sombras Nude", categoria: "Ojos", precio: 60, stock: 5 },
      { id: 'FR04', nombre: "Fijador de Maquillaje Spray", categoria: "Rostro", precio: 30, stock: 15 },
      { id: 'MS05', nombre: "Máscara de Pestañas Volumen", categoria: "Ojos", precio: 28, stock: 1 }
    ];

    // Cargar productos en la tabla al iniciar
    document.addEventListener("DOMContentLoaded", () => renderizarTabla(inventarioMaquillaje));

    function registrarLog(mensaje) {
      const panel = document.getElementById("logPanel");
      panel.innerHTML += `<div>> ${mensaje}</div>`;
      panel.scrollTop = panel.scrollHeight;
    }

    // 2. CONDICIONALES Y BUCLES para Maquillaje
    function procesarInventario() {
      document.getElementById("logPanel").innerHTML = "";
      registrarLog("Iniciando tratamiento de belleza para el inventario... ✨");

      inventarioMaquillaje.forEach(item => {
        let descuento = 0;

        // CONDICIONAL: Reglas de belleza
        if (item.categoria === "Labios") {
          descuento = 0.25; // 25% descuento - ¡Semana del Labial!
        } else if (item.categoria === "Ojos") {
          descuento = 0.15; // 15% descuento - ¡Mirada Impactante!
        } else {
          descuento = 0.05; // 5% para el resto
        }

        item.precioFinal = item.precio * (1 - descuento);

        // CONDICIONAL: Regla de stock para belleza
        if (item.stock <= 3) {
          item.estado = "💄 REPOSICIÓN URGENTE";
          registrarLog(`⚠️ ATENCIÓN BEAUTY: ¡Quedan pocas unidades de '${item.nombre}' (${item.stock})!`);
        } else {
          item.estado = "Stock Radiante";
        }
      });

      registrarLog("✨ Catálogo embellecido y precios actualizados.");
      renderizarTabla(inventarioMaquillaje);
    }

    // 3. BUCLE Y FILTRADO de Colección
    function filtrarStockBajo() {
      const criticos = inventarioMaquillaje.filter(item => item.stock <= 3);
      registrarLog(`Filtro aplicado: Mostrando ${criticos.length} productos que necesitan un retoque de stock.`);
      renderizarTabla(criticos);
    }

    function reiniciarVista() {
      renderizarTabla(inventarioMaquillaje);
      registrarLog("Vista del catálogo restablecida.");
    }

    // Renderizar la colección en la vista HTML con toques de estilo
    function renderizarTabla(datos) {
      const tbody = document.getElementById("tablaProductos");
      tbody.innerHTML = "";

      for (const prod of datos) {
        const fila = document.createElement("tr");
        const claseEstado = prod.stock <= 3 ? "alerta" : "normal";
        const precioFinalTexto = prod.precioFinal ? `$${prod.precioFinal.toFixed(2)}` : "—";

        fila.innerHTML = `
          <td>${prod.id}</td>
          <td><strong>${prod.nombre}</strong></td>
          <td>${prod.categoria}</td>
          <td>$${prod.precio.toFixed(2)}</td>
          <td><strong>${precioFinalTexto}</strong></td>
          <td>${prod.stock}</td>
          <td><span class="${claseEstado}">${prod.estado || "Pendiente 💖"}</span></td>
        `;
        tbody.appendChild(fila);
      }
    }
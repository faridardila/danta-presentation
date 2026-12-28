/* ==========================================================================
   DIAPOSITIVA 3: MERCADO
   Barras con las camas, cunas e incubadoras neonatales de Bogotá.
   ========================================================================== */
{
  const { porId, todos, decimal } = Danta;

  /* ---------- Datos (fuente: 'camas'). Los totales se calculan solos ---------- */
  const TIPOS = [
    { nombre: 'Incubadoras', color: 'var(--serie-1)', letra: '#fff' },
    { nombre: 'Cunas', color: 'var(--serie-2)', letra: '#06222c' },
    { nombre: 'Camas', color: 'var(--serie-3)', letra: '#06222c' }
  ];
  // cantidad: en el mismo orden de TIPOS
  const NIVELES = [
    { nombre: 'Intermedio', nota: 'Ya no están críticos, pero pueden complicarse', cantidad: [280, 6, 48] },
    { nombre: 'Básico', nota: 'Estables, por ejemplo ganando peso', cantidad: [94, 136, 67] },
    { nombre: 'Intensivo', nota: 'En estado crítico', cantidad: [230, 0, 50] }
  ];

  const sumar = lista => lista.reduce((a, b) => a + b, 0);
  const totalNivel = nivel => sumar(nivel.cantidad);
  const total = sumar(NIVELES.map(totalNivel));
  const mayor = Math.max(...NIVELES.map(totalNivel));

  /* ---------- Gráfico ---------- */
  const parte = (nivel, n, t) => {
    const cantidad = nivel.cantidad[t], tipo = TIPOS[t];
    if (!cantidad) return '';
    return `<button data-nivel="${n}" data-tipo="${t}" aria-pressed="false"
      style="flex: ${cantidad} 1 0; background: ${tipo.color}; color: ${tipo.letra}"
      aria-label="${tipo.nombre} de cuidado ${nivel.nombre.toLowerCase()}: ${cantidad}">${cantidad > 30 ? cantidad : ''}</button>`;
  };
  const barra = (nivel, n) => `
    <div class="barra">
      <div><b>${nivel.nombre}</b><small>${nivel.nota}</small></div>
      <div class="partes" style="width: ${totalNivel(nivel) / mayor * 100}%">${TIPOS.map((_, t) => parte(nivel, n, t)).join('')}</div>
      <div class="total">${totalNivel(nivel)}</div>
    </div>`;

  /* ---------- Tabla con los mismos datos ---------- */
  const celdas = lista => lista.map(x => `<td>${x}</td>`).join('');
  const tabla = `
    <table>
      <thead><tr><th>Nivel</th>${TIPOS.map(t => `<th>${t.nombre}</th>`).join('')}<th>Total</th></tr></thead>
      <tbody>${NIVELES.map(n => `<tr><td>${n.nombre}</td>${celdas(n.cantidad)}<td><b>${totalNivel(n)}</b></td></tr>`).join('')}</tbody>
      <tfoot><tr><td>Total</td>${celdas(TIPOS.map((_, t) => sumar(NIVELES.map(n => n.cantidad[t]))))}<td>${total}</td></tr></tfoot>
    </table>`;

  function mostrarDetalle(boton) {
    const nivel = NIVELES[boton.dataset.nivel], tipo = TIPOS[boton.dataset.tipo];
    const cantidad = nivel.cantidad[boton.dataset.tipo];
    porId('detalle').innerHTML = `<b>${tipo.nombre} de cuidado ${nivel.nombre.toLowerCase()}:</b> ${cantidad} lugares, ${decimal((cantidad / total * 100).toFixed(1))} % del total de la ciudad.`;
    Danta.seleccionar(todos('.partes button'), boton);
  }

  Danta.diapositiva({
    id: 'mercado',
    nombre: 'Mercado',
    fondo: 'claro',
    fuente: 'camas',

    html: `
  <h2>En Bogotá, el cuidado intermedio es el nivel con más lugares para recién nacidos</h2>
  <p class="entrada">La ciudad tiene ${total} camas, cunas e incubadoras neonatales habilitadas. De ellas, ${totalNivel(NIVELES[0])} son de cuidado intermedio. Toca una barra para ver el detalle.</p>

  <div id="grafico">
    <div class="leyenda">${TIPOS.map(t => `<span><i style="background: ${t.color}"></i>${t.nombre}</span>`).join('')}</div>
    ${NIVELES.map(barra).join('')}
    <p id="detalle" aria-live="polite"></p>
  </div>
  <div id="tabla" hidden>${tabla}</div>

  <div class="fila"><button class="boton" id="ver-tabla">Ver como tabla</button></div>
`,

    iniciar() {
      const partes = todos('.partes button');
      partes.forEach(b => b.onclick = b.onpointerenter = b.onfocus = () => mostrarDetalle(b));
      mostrarDetalle(partes[0]);

      porId('ver-tabla').onclick = () => {
        const verTabla = porId('tabla').hidden;
        porId('tabla').hidden = !verTabla;
        porId('grafico').hidden = verTabla;
        porId('ver-tabla').textContent = verTabla ? 'Ver como gráfico' : 'Ver como tabla';
        Danta.ajustarTamano();
      };
    }
  });
}

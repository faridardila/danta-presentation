/* ==========================================================================
   DIAPOSITIVA 1: INICIO
   La cuna mide al bebé; un zoom muestra las señales y llegan al computador.
   Las señales son un dibujo, no datos reales.
   ========================================================================== */
{
  const { porId, todos, sinMovimiento } = Danta;

  /* ---------- Posición de cada grupo: [x, y, escala] ---------- */
  const POSICIONES = {
    escritorio: {
      lienzo: '0 0 1310 570',
      cuna: [14, 4, 1.12], senales: [690, 158, .95], computador: [910, 248, 1.15],
      camino: 'M834 158Q1088 140 1084 238'
    },
    celular: {
      lienzo: '0 0 600 772',
      cuna: [-14, 10, .9], senales: [492, 128, .66], computador: [205, 462, 1.1],
      camino: 'M520 232Q560 360 440 452'
    }
  };

  /* ---------- Forma de las señales (s = segundos) ---------- */
  const SEGUNDOS_POR_RESPIRACION = 2.2;
  const SEGUNDOS_POR_LATIDO = .48;

  const respiracion = s => Math.sin(s * Math.PI * 2 / SEGUNDOS_POR_RESPIRACION);
  const corazon = s => {
    const fase = ((s + 100) % SEGUNDOS_POR_LATIDO) / SEGUNDOS_POR_LATIDO;
    const golpe = Math.exp(-(((fase - .25) / .09) ** 2)) + .32 * Math.exp(-(((fase - .55) / .1) ** 2));
    return golpe * 1.8 - .8;
  };

  /** Devuelve el trazo de una señal que avanza de derecha a izquierda */
  function trazo(senal, segundo, { ventana, x, ancho, y, alto, puntos }) {
    let d = '';
    for (let n = 0; n <= puntos; n++) {
      const valor = senal(segundo - (1 - n / puntos) * ventana);
      d += `${n ? 'L' : 'M'}${(x + n / puntos * ancho).toFixed(1)} ${(y - valor * alto).toFixed(1)}`;
    }
    return d;
  }

  /* ---------- Tarjetas de la plataforma ---------- */
  const CUNA_EN_ALERTA = 4;
  const tarjeta = n => {
    const x = 25 + n % 3 * 84, y = 41 + (n > 2 ? 68 : 0), alerta = n === CUNA_EN_ALERTA;
    return `<g transform="translate(${x} ${y})" color="${alerta ? '#06222c' : '#0d6a89'}">
      <rect width="78" height="62" rx="5" fill="${alerta ? 'var(--acento)' : '#e3f0f5'}"/>
      <svg x="6" y="6" width="20" height="24"><use href="#cuna-pequena"/></svg>
      ${alerta
        ? '<path d="M62 7q8 1 8 11l3 6H51l3-6q0-10 8-11zM58 26h8q-1 4-4 4t-4-4z" fill="#06222c"/>'
        : '<rect x="34" y="10" width="36" height="5" rx="2.5" fill="#a9cbd8"/><rect x="34" y="20" width="24" height="5" rx="2.5" fill="#a9cbd8"/>'}
      <path class="linea-tarjeta" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linejoin="round"/>
    </g>`;
  };

  /* ---------- Acomodar los grupos según la pantalla ---------- */
  function acomodar() {
    const enCelular = innerWidth <= 640;
    const p = enCelular ? POSICIONES.celular : POSICIONES.escritorio;
    const mover = ([x, y, escala]) => `translate(${x} ${y}) scale(${escala})`;
    const escena = porId('escena');

    escena.setAttribute('viewBox', p.lienzo);
    escena.setAttribute('preserveAspectRatio', enCelular ? 'xMidYMid' : 'xMidYMax');
    porId('grupo-cuna').setAttribute('transform', mover(p.cuna));
    porId('grupo-senales').setAttribute('transform', mover(p.senales));
    porId('grupo-computador').setAttribute('transform', mover(p.computador));
    porId('camino').setAttribute('d', p.camino);

    // Zoom: une el círculo pequeño del sensor con el círculo grande de las señales
    const [cx, cy, escalaCuna] = p.cuna, [gx, gy, escalaSenales] = p.senales;
    const sx = cx + 240 * escalaCuna, sy = cy + 90 * escalaCuna;
    const radioChico = 24, radioGrande = 150 * escalaSenales;
    const angulo = Math.atan2(gy - sy, gx - sx);
    const abertura = Math.acos((radioChico - radioGrande) / Math.hypot(gx - sx, gy - sy));
    const punto = (x, y, r, a) => `${(x + r * Math.cos(a)).toFixed(1)} ${(y + r * Math.sin(a)).toFixed(1)}`;
    const a = punto(sx, sy, radioChico, angulo + abertura), b = punto(gx, gy, radioGrande, angulo + abertura);
    const c = punto(gx, gy, radioGrande, angulo - abertura), d = punto(sx, sy, radioChico, angulo - abertura);

    porId('zoom-sensor').setAttribute('cx', sx);
    porId('zoom-sensor').setAttribute('cy', sy);
    porId('zoom-luz').setAttribute('d', `M${a}L${b}L${c}L${d}Z`);
    porId('zoom-bordes').setAttribute('d', `M${a}L${b}M${d}L${c}`);
  }

  /* ---------- Dibujar un instante de la animación ---------- */
  function dibujar(segundo) {
    porId('linea-respiracion').setAttribute('d', trazo(respiracion, segundo, { ventana: 5.5, x: -62, ancho: 178, y: -56, alto: 25, puntos: 60 }));
    porId('linea-corazon').setAttribute('d', trazo(corazon, segundo, { ventana: 2.4, x: -62, ancho: 178, y: 58, alto: 24, puntos: 90 }));

    todos('.linea-tarjeta').forEach((linea, n) => {
      const esCorazon = n % 3 === 1;
      linea.setAttribute('d', trazo(esCorazon ? corazon : respiracion, segundo + n * .7, { ventana: esCorazon ? 2 : 5, x: 7, ancho: 64, y: 46, alto: 7, puntos: 34 }));
    });

    // El pecho sube y baja al mismo ritmo que la línea de respiración
    const pecho = 1 + .035 * (respiracion(segundo) + 1);
    porId('grupo-cuna').querySelector('.pecho').setAttribute('transform', `translate(0 ${290 * (1 - pecho)}) scale(1 ${pecho})`);

    const camino = porId('camino'), largo = camino.getTotalLength();
    todos('#puntos circle').forEach((circulo, n) => {
      const { x, y } = camino.getPointAtLength(((segundo / 2.6 + n / 3) % 1) * largo);
      circulo.setAttribute('cx', x);
      circulo.setAttribute('cy', y);
    });
  }

  let visible = false;
  const INSTANTE_FIJO = 20.4;
  function animar(ms) {
    if (!visible) return;
    dibujar(ms / 1000 + 20);
    requestAnimationFrame(animar);
  }

  Danta.diapositiva({
    id: 'inicio',
    nombre: 'Inicio',
    fondo: 'sala',
    ajustar: false,

    html: `
  <h1>Una cuna que vigila al recién nacido sin tocarlo</h1>

  <svg id="escena" role="img" aria-label="Un bebé duerme en una cuna. El sensor de arriba capta su respiración y su ritmo cardíaco, y las señales llegan a una plataforma en el computador">

    <!-- Cuna con el bebé -->
    <g id="grupo-cuna">${Danta.dibujos.cuna}</g>

    <!-- Zoom desde el sensor -->
    <path id="zoom-luz" fill="#8fd3ea" fill-opacity=".2"/><path id="zoom-bordes" fill="none" stroke="#8fd3ea" stroke-width="3"/><circle id="zoom-sensor" r="24" fill="none" stroke="#8fd3ea" stroke-width="4"/>

    <!-- Datos que viajan a la plataforma -->
    <path id="camino" fill="none" stroke="#8fd3ea" stroke-width="4" stroke-dasharray="2 12" stroke-linecap="round"/><g id="puntos" fill="#fff"><circle r="7"/><circle r="7"/><circle r="7"/></g>

    <!-- Señales: respiración y corazón -->
    <g id="grupo-senales"><circle r="150" fill="#06303f" stroke="#fff" stroke-width="7"/>
<path transform="translate(-98 -56)" fill="#8fd3ea" d="M-2 -16h4v13l5 4q2-9 7-9 8 3 8 22 0 5-5 4l-9-3q-4-1-4-6V5L0 1l-4 4v4q0 5-4 6l-9 3q-5 1-5-4 0-19 8-22 5 0 7 9l5-4z"/>
<path transform="translate(-98 54)" fill="#fff" d="M0 15C-22 0-17-15-8-15Q-2-15 0-9 2-15 8-15C17-15 22 0 0 15Z"/>
<path id="linea-respiracion" fill="none" stroke="#8fd3ea" stroke-width="5" stroke-linejoin="round"/><path id="linea-corazon" fill="none" stroke="#fff" stroke-width="5" stroke-linejoin="round"/></g>

    <!-- Computador con la plataforma -->
    <g id="grupo-computador"><rect x="-46" y="212" width="392" height="13" rx="5" fill="#fff"/><rect x="-46" y="219" width="392" height="6" rx="3" fill="#c4dfe9"/><path d="M-30 225H330V276H-30Z" fill="#2f8dab"/><path d="M-30 225H330V232H-30Z" fill="#0a4d64" opacity=".4"/><path d="M-18 238H142V276H-18ZM158 238H318V276H158Z" fill="#4aa3bf"/><rect x="48" y="244" width="28" height="5" rx="2.500" fill="#eaf7fb"/><rect x="224" y="244" width="28" height="5" rx="2.500" fill="#eaf7fb"/><rect x="8" y="0" width="284" height="188" rx="12" fill="#06303f"/><rect x="17" y="9" width="266" height="170" rx="4" fill="#fff"/><path d="M17 33V13q0-4 4-4h258q4 0 4 4v20z" fill="#0d6a89"/><svg x="24" y="12" width="22" height="18" color="#fff"><use href="#danta-logo"/></svg><svg x="50" y="15" width="40" height="12" color="#fff"><use href="#danta-palabra"/></svg><g id="tarjetas"></g><path d="M-6 187H306L320 204Q320 212 311 212H-11Q-20 212-20 204Z" fill="#fff"/><path d="M-20 204H320Q320 212 311 212H-11Q-20 212-20 204Z" fill="#c4dfe9"/><path d="M118 187h64q0 7-7 7h-50q-7 0-7-7z" fill="#c4dfe9"/></g>
</svg>
`,

    iniciar() {
      porId('tarjetas').innerHTML = [0, 1, 2, 3, 4, 5].map(tarjeta).join('');
      acomodar();
      dibujar(INSTANTE_FIJO);
      addEventListener('resize', () => { acomodar(); dibujar(INSTANTE_FIJO); });
    },
    alEntrar() {
      visible = true;
      if (!sinMovimiento) requestAnimationFrame(animar);
    },
    alSalir() { visible = false; }
  });
}

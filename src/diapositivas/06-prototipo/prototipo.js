/* ==========================================================================
   PROTOTIPO (guion: escena 5)
   Una pantalla grande muestra lo que existe hoy de cada parte. Avanza sola una
   vez y se queda en la plataforma; también se puede tocar cada parte.

   FALTAN el video o la animación del sensor (el formato no está decidido) y la
   captura de la plataforma. Mientras tanto, se ve una ilustración.

   Por ahora está listo para estos archivos, que aparecen solos:
     public/video/sensor.mp4                 video del sensor
     public/modelos/sensor.glb               modelo 3D del sensor
     public/img/prototipo/plataforma.png     captura de la plataforma
   Si hay video y modelo, salen dos botones para alternarlos.
   ========================================================================== */
import { Danta } from '../../js/nucleo.js';
import { existe, crearVideo, nota } from '../../js/archivos.js';
import { respiracion, corazon, trazo } from '../../js/senales.js';
import './prototipo.css';

const { porId, todos, sinMovimiento } = Danta;

/* ---------- Lo que se puede cambiar ---------- */
const SEGUNDOS_POR_PARTE = 5;

// Etapas por las que pasa cada parte. `etapa` dice hasta cuál ha llegado (1, 2 o 3)
const ETAPAS = ['En diseño', 'Prototipo en desarrollo', 'Probada con usuarios'];

const PARTES = [
  {
    id: 'sensor', nombre: 'Sensor', etapa: 2,
    texto: 'Usa radiofrecuencia para medir la respiración y el ritmo cardíaco sin tocar.',
    video: 'video/sensor.mp4', modelo: 'modelos/sensor.glb', rotulo: 'Ilustración',
    falta: 'Falta el video o la animación del sensor'
  },
  {
    id: 'ia', nombre: 'Inteligencia artificial', etapa: 1,
    texto: 'Buscará separar un cambio real de un simple movimiento.',
    rotulo: 'Modelo sin entrenar'
  },
  {
    id: 'plataforma', nombre: 'Plataforma', etapa: 3,
    texto: 'Muestra a cada bebé y avisa quién necesita atención.',
    imagen: 'img/prototipo/plataforma.png', rotulo: 'Ilustración',
    falta: 'Falta la captura de la plataforma'
  }
];

/* ---------- Ilustración del sensor ---------- */
const SENSOR = `
  <svg viewBox="0 0 800 450" preserveAspectRatio="xMidYMax slice">
    <!-- Persona -->
    <g>
      <path id="torso" d="M268 460Q262 268 352 236H448Q538 268 532 460Z" fill="#8fd3ea"/>
      <path d="M372 236L400 264 428 236V196H372Z" fill="#b57a54"/>
      <circle cx="400" cy="140" r="56" fill="#c58a63"/>
      <path d="M342 146Q334 68 400 70T458 146Q446 110 404 106 356 108 342 146Z" fill="#1f120d"/>
      <path d="M378 146v7M422 146v7" stroke="#1f120d" stroke-width="7" stroke-linecap="round"/>
      <path d="M386 174q14 9 28 0" fill="none" stroke="#7d4a2e" stroke-width="5" stroke-linecap="round"/>
    </g>
    <!-- Sensor -->
    <path d="M96 400H166M131 400V350" stroke="#c4dfe9" stroke-width="10" stroke-linecap="round"/>
    <rect x="78" y="226" width="106" height="128" rx="9" fill="#2b86a5"/>
    <g fill="#cfe6ee"><rect x="94" y="242" width="31" height="25" rx="3"/><rect x="137" y="242" width="31" height="25" rx="3"/><rect x="94" y="277" width="31" height="25" rx="3"/><rect x="137" y="277" width="31" height="25" rx="3"/></g>
    <rect x="112" y="314" width="38" height="28" rx="3" fill="#06303f"/>
    <!-- Ondas -->
    <g fill="none" stroke="#8fd3ea" stroke-width="7" stroke-linecap="round"><path class="onda" d="M206 262q18 28 0 56"/><path class="onda" d="M230 246q29 44 0 88"/><path class="onda" d="M254 230q40 60 0 120"/></g>
    <!-- Señal -->
    <rect x="566" y="196" width="208" height="150" rx="12" fill="#0a4d64"/>
    <path id="senal-sensor" fill="none" stroke="#fff" stroke-width="6" stroke-linejoin="round" stroke-linecap="round"/>
  </svg>`;

/* ---------- Esquema de la inteligencia artificial ---------- */
const IA = `
  <div class="flujo">
    <div class="entradas">
      <div class="nodo"><svg viewBox="0 0 90 40"><path id="senal-ia" fill="none" stroke="#8fd3ea" stroke-width="4" stroke-linejoin="round"/></svg>Señal del sensor</div>
      <div class="nodo"><svg viewBox="0 0 90 40"><path d="M22 8h32q5 0 5 5v14q0 5-5 5H22q-5 0-5-5V13q0-5 5-5zM62 17l14-7v20l-14-7z" fill="#8fd3ea"/></svg>Video de la cámara</div>
    </div>
    <div class="modelo">
      <svg viewBox="0 0 120 120">
        <circle cx="60" cy="60" r="55" fill="#0a4d64" stroke="#fff" stroke-width="5"/>
        <path d="M36 36L60 60 36 84M36 36L60 24 84 45M36 84L60 96 84 75M60 60L84 45M60 60L84 75M60 24V96" fill="none" stroke="#8fd3ea" stroke-width="3"/>
        <g fill="#fff"><circle cx="36" cy="36" r="7"/><circle cx="36" cy="84" r="7"/><circle cx="60" cy="24" r="7"/><circle cx="60" cy="60" r="8"/><circle cx="60" cy="96" r="7"/><circle cx="84" cy="45" r="7"/><circle cx="84" cy="75" r="7"/></g>
      </svg>
      <span>Preentrenamiento con videos</span>
    </div>
    <div class="salidas">
      <div class="nodo alerta">Cambio real: avisa</div>
      <div class="nodo">Solo movimiento: no avisa</div>
    </div>
  </div>`;

/* ---------- Ilustración de la plataforma ---------- */
const CUNA_EN_ALERTA = 1;
const ficha = n => {
  const x = 40 + n % 3 * 246, y = 92 + (n > 2 ? 170 : 0), alerta = n === CUNA_EN_ALERTA;
  return `<g transform="translate(${x} ${y})" color="${alerta ? '#06222c' : '#0d6a89'}">
    <rect width="228" height="152" rx="10" fill="${alerta ? 'var(--acento)' : '#e3f0f5'}"/>
    <svg x="14" y="12" width="42" height="50"><use href="#cuna-pequena"/></svg>
    <rect x="70" y="20" width="${alerta ? 84 : 110}" height="11" rx="5" fill="${alerta ? '#06222c' : '#a9cbd8'}"/><rect x="70" y="40" width="64" height="11" rx="5" fill="${alerta ? '#06222c80' : '#a9cbd8'}"/>
    ${alerta ? '<path d="M196 16q14 2 14 20l6 12h-40l6-12q0-18 14-20zM189 51h14q-2 7-7 7t-7-7z" fill="#06222c"/>' : ''}
    <path class="ficha-respiracion" fill="none" stroke="currentColor" stroke-width="4" stroke-linejoin="round"/>
    <path class="ficha-corazon" fill="none" stroke="currentColor" stroke-width="3" stroke-linejoin="round" opacity=".6"/>
  </g>`;
};
const PLATAFORMA = `
  <svg viewBox="0 0 800 450">
    <rect width="800" height="450" fill="#fff"/>
    <rect width="800" height="66" fill="#0d6a89"/>
    <svg x="36" y="13" width="50" height="40" color="#fff"><use href="#danta-logo"/></svg>
    <svg x="94" y="19" width="92" height="27" color="#fff"><use href="#danta-palabra"/></svg>
    ${[0, 1, 2, 3, 4, 5].map(ficha).join('')}
  </svg>`;

const ILUSTRACIONES = { sensor: SENSOR, ia: IA, plataforma: PLATAFORMA };

/* ---------- Piezas de la diapositiva ---------- */
const vista = p => `
  <div class="vista" data-parte="${p.id}">
    <div class="medio ilustracion" aria-hidden="true">${ILUSTRACIONES[p.id]}</div>
    <span class="rotulo">${p.rotulo}</span>
    ${p.falta ? nota(p.falta) : ''}
  </div>`;

const avance = etapa => `
  <span class="avance"><i class="${etapa >= 1 ? 'lista' : ''}"></i><i class="${etapa >= 2 ? 'lista' : ''}"></i><i class="${etapa >= 3 ? 'lista' : ''}"></i></span>
  <span class="etapa">${ETAPAS[etapa - 1]}</span>`;

const opcion = p => `
  <button class="parte-prototipo">
    <b>${p.nombre}</b>
    <span class="texto">${p.texto}</span>
    ${avance(p.etapa)}
  </button>`;

/* ---------- Video, modelo o captura reales, si ya están en public/ ---------- */
const caja = id => document.querySelector(`.vista[data-parte="${id}"]`);

/** Muestra uno de los medios de la caja y su rótulo */
function elegirMedio(vista, medio, rotulo) {
  todos('.medio', vista).forEach(m => m.hidden = m !== medio);
  vista.querySelector('.rotulo').textContent = rotulo;
  actualizar();
}

let visor = null;

async function agregarSensor({ id, video: rutaVideo, modelo: rutaModelo }) {
  const vista = caja(id);
  const [hayVideo, hayModelo] = await Promise.all([existe(rutaVideo), existe(rutaModelo)]);
  if (hayVideo || hayModelo) vista.querySelector('.falta')?.remove();

  let video, lienzo;
  if (hayVideo) {
    video = crearVideo(rutaVideo, { repetir: true });
    video.className = 'medio';
    vista.prepend(video);
    elegirMedio(vista, video, 'Prototipo en desarrollo');
  }
  if (hayModelo) {
    lienzo = document.createElement('div');
    lienzo.className = 'medio visor';
    lienzo.setAttribute('aria-label', 'Modelo 3D del sensor. Se puede girar');
    lienzo.addEventListener('pointerdown', () => cancelar());   // al girarlo, deja de pasar solo
    vista.prepend(lienzo);
    lienzo.hidden = hayVideo;
    if (!hayVideo) elegirMedio(vista, lienzo, 'Modelo 3D');
    try {
      // Three.js se descarga solo si hay un modelo que mostrar
      const { crearVisor } = await import('../../js/visor-3d.js');
      visor = await crearVisor(lienzo, rutaModelo);
      if (sinMovimiento) visor.quieto();
      actualizar();
    } catch (error) {
      console.error('No se pudo mostrar el modelo del sensor:', error);
      lienzo.remove();
      elegirMedio(vista, video ?? vista.querySelector('.ilustracion'), video ? 'Prototipo en desarrollo' : 'Ilustración');
      return;
    }
  }
  if (hayVideo && hayModelo) {
    const grupo = document.createElement('div');
    grupo.className = 'alternar';
    grupo.innerHTML = '<button aria-pressed="true">Video</button><button aria-pressed="false">Modelo 3D</button>';
    const [verVideo, verModelo] = grupo.children;
    verVideo.onclick = () => { cancelar(); Danta.seleccionar([verVideo, verModelo], verVideo); elegirMedio(vista, video, 'Prototipo en desarrollo'); };
    verModelo.onclick = () => { cancelar(); Danta.seleccionar([verVideo, verModelo], verModelo); elegirMedio(vista, lienzo, 'Modelo 3D'); };
    vista.append(grupo);
  }
}

async function agregarCaptura({ id, imagen: ruta, nombre }) {
  if (!await existe(ruta)) return;
  const vista = caja(id), imagen = document.createElement('img');
  Object.assign(imagen, { src: ruta, alt: `Captura: ${nombre}`, className: 'medio' });
  vista.prepend(imagen);
  vista.querySelector('.falta')?.remove();
  elegirMedio(vista, imagen, 'Datos simulados');
}

/* ---------- Cambiar de parte ---------- */
let elegida = 0, activa = false;

/** Reproduce solo lo que se está viendo y detiene lo demás */
function actualizar() {
  todos('.vista').forEach((v, n) => {
    const video = v.querySelector('video');
    if (video) activa && n === elegida && !video.hidden ? video.play().catch(() => {}) : video.pause();
  });
  const lienzo = document.querySelector('.visor');
  if (visor) activa && elegida === 0 && !lienzo.hidden ? visor.iniciar() : visor.detener();
}

function mostrar(numero) {
  elegida = numero;
  todos('.vista').forEach((v, n) => v.classList.toggle('visible', n === numero));
  const opciones = todos('.parte-prototipo');
  Danta.seleccionar(opciones, opciones[numero]);
  actualizar();
}

/* ---------- Movimiento de las ilustraciones ---------- */
function dibujar(s) {
  const parte = PARTES[elegida].id;
  if (parte === 'sensor') {
    porId('senal-sensor').setAttribute('d', trazo(respiracion, s, { ventana: 5, x: 584, ancho: 172, y: 271, alto: 38, puntos: 60 }));
    const pecho = 1 + .012 * respiracion(s);
    porId('torso').setAttribute('transform', `translate(${400 * (1 - pecho)} ${460 * (1 - pecho)}) scale(${pecho})`);
  }
  if (parte === 'ia') porId('senal-ia').setAttribute('d', trazo(respiracion, s, { ventana: 5, x: 5, ancho: 80, y: 20, alto: 13, puntos: 40 }));
  if (parte === 'plataforma') {
    todos('.ficha-respiracion').forEach((l, n) => l.setAttribute('d', trazo(respiracion, s + n * .7, { ventana: 6, x: 16, ancho: 196, y: 86, alto: n === CUNA_EN_ALERTA ? 4 : 13, puntos: 50 })));
    todos('.ficha-corazon').forEach((l, n) => l.setAttribute('d', trazo(corazon, s + n * .3, { ventana: 3, x: 16, ancho: 196, y: 126, alto: 11, puntos: 90 })));
  }
}

let turnos = [];
const cancelar = () => { turnos.forEach(clearTimeout); turnos = []; };
function animar(ms) {
  if (!activa || sinMovimiento) return;
  dibujar(ms / 1000 + 20);
  requestAnimationFrame(animar);
}

export default {
  id: 'prototipo',
  nombre: 'Prototipo',
  fondo: 'claro',

  html: `
    <h2>La plataforma ya funciona; el sensor y la IA están en desarrollo</h2>
    <div class="prototipo">
      <div class="pantalla">${PARTES.map(vista).join('')}</div>
      <div class="opciones" role="group" aria-label="Partes del prototipo">${PARTES.map(opcion).join('')}</div>
    </div>
  `,

  iniciar() {
    todos('.parte-prototipo').forEach((boton, n) => boton.onclick = () => {
      cancelar();
      mostrar(n);
      dibujar(20.4);
    });
    PARTES.forEach((_, n) => { mostrar(n); dibujar(20.4); });
    mostrar(0);
    agregarSensor(PARTES.find(p => p.id === 'sensor'));
    agregarCaptura(PARTES.find(p => p.id === 'plataforma'));
  },
  alEntrar() {
    activa = true;
    mostrar(0);
    if (sinMovimiento) return;
    requestAnimationFrame(animar);
    for (let n = 1; n < PARTES.length; n++) turnos.push(setTimeout(mostrar, n * SEGUNDOS_POR_PARTE * 1000, n));
  },
  alSalir() {
    activa = false;
    cancelar();
    actualizar();
  }
};

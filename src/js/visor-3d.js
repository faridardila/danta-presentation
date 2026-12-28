/* ==========================================================================
   VISOR 3D
   Muestra un modelo .glb que se puede mover con el mouse o el dedo. Acepta
   modelos comprimidos con Draco o Meshopt, y reproduce la animación si la trae.

   Un objeto que gira solo. Se centra y la cámara se ajusta a su tamaño:
     const visor = await crearVisor(contenedor, 'modelos/sensor.glb', { lado: [1, .5, 1] });

   Un lugar con varias vistas. `desde` es dónde está la cámara y `hacia` qué
   mira, como [x, y, z] en las medidas del modelo:
     const visor = await crearVisor(contenedor, 'modelos/sala.glb', {
       vistas: { sala: { desde: [0, 2, 5], hacia: [0, 1, 0] } }
     });
     visor.irA('sala', 2);   // llega en 2 segundos; con 0 es inmediato

   Otras opciones:
     lado         desde qué lado se empieza a ver el objeto que gira
     giro         grados que se inclina el objeto hacia adelante o hacia atrás
     recorridos   caminos de puntos que avanzan: [{ desde, hacia, alto }]. Solo se
                  ven en la primera vista, para no tapar las demás
     alTocar      función que se llama cuando la persona mueve la cámara

   visor.iniciar() al mostrar la diapositiva y visor.detener() al ocultarla.
   ========================================================================== */
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { DRACOLoader } from 'three/addons/loaders/DRACOLoader.js';
import { MeshoptDecoder } from 'three/addons/libs/meshopt_decoder.module.js';

const ANGULO = 40;                 // apertura de la cámara, en grados
const PUNTOS_POR_RECORRIDO = 5;
const vector = ([x, y, z]) => new THREE.Vector3(x, y, z);
const suavizar = t => t * t * (3 - 2 * t);

export async function crearVisor(contenedor, ruta, { vistas = null, lado = [.7, .3, 1], giro = 0, recorridos = [], alTocar } = {}) {
  /* ---------- Modelo ---------- */
  const draco = new DRACOLoader();
  const cargador = new GLTFLoader().setDRACOLoader(draco).setMeshoptDecoder(MeshoptDecoder);
  const { scene: modelo, animations: animaciones } = await cargador.loadAsync(ruta);
  draco.dispose();

  /* ---------- Escena y luz ---------- */
  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
  renderer.toneMapping = vistas ? THREE.NeutralToneMapping : THREE.ACESFilmicToneMapping;

  const escena = new THREE.Scene();
  escena.environment = new THREE.PMREMGenerator(renderer).fromScene(new RoomEnvironment(), .04).texture;
  escena.environmentIntensity = vistas ? .62 : 1;
  const luz = new THREE.DirectionalLight('#ffffff', vistas ? 1.1 : 1.6);
  luz.position.set(3, 5, 4);
  escena.add(luz, modelo);

  /* ---------- Cámara ---------- */
  modelo.rotation.x = giro * Math.PI / 180;
  modelo.updateMatrixWorld(true);
  const caja = new THREE.Box3().setFromObject(modelo, true);
  const radio = caja.getSize(new THREE.Vector3()).length() / 2;
  const camara = new THREE.PerspectiveCamera(ANGULO, 1, radio / 100, radio * 20);

  const controles = new OrbitControls(camara, renderer.domElement);
  Object.assign(controles, { enableDamping: true, enablePan: false, enableZoom: false });
  if (vistas) {
    controles.maxPolarAngle = Math.PI * .52;      // que la cámara no baje del piso
    controles.rotateSpeed = .5;
  } else {
    modelo.position.sub(caja.getCenter(new THREE.Vector3()));
    Object.assign(controles, { autoRotate: true, autoRotateSpeed: 1.6 });
    camara.position.set(...lado);
  }

  function encuadrar() {
    const ancho = contenedor.clientWidth, alto = contenedor.clientHeight;
    if (!ancho || !alto) return;
    renderer.setSize(ancho, alto, false);
    camara.aspect = ancho / alto;

    const mitad = Math.tan(ANGULO * Math.PI / 360);
    if (vistas) {
      // En pantallas angostas abre la cámara para que quepa lo mismo a lo ancho
      camara.fov = Math.min(78, Math.atan(mitad * Math.max(1, 1.45 / camara.aspect)) * 360 / Math.PI);
    } else {
      camara.position.setLength(radio * .96 / Math.sin(Math.atan(mitad * Math.min(1, camara.aspect))));
    }
    camara.updateProjectionMatrix();
    controles.update();
    renderer.render(escena, camara);
  }

  /* ---------- Ir de una vista a otra ---------- */
  const primera = vistas && Object.keys(vistas)[0];
  let viaje = null, tamanoPuntos = 1, conPuntos = true;
  function irA(nombre, segundos = 0) {
    const vista = vistas[nombre];
    conPuntos = nombre === primera;
    if (!segundos) { tamanoPuntos = +conPuntos; moverPuntos(.3); }
    viaje = {
      t: 0, segundos,
      camara: [camara.position.clone(), vector(vista.desde)],
      mira: [controles.target.clone(), vector(vista.hacia)]
    };
    if (!segundos) viajar(0);
  }
  function viajar(paso) {
    viaje.t += paso;
    const avance = viaje.segundos ? suavizar(Math.min(1, viaje.t / viaje.segundos)) : 1;
    camara.position.lerpVectors(...viaje.camara, avance);
    controles.target.lerpVectors(...viaje.mira, avance);
    if (avance === 1) viaje = null;
    controles.update();
    renderer.render(escena, camara);
  }
  controles.addEventListener('start', () => { viaje = null; alTocar?.(); });

  /* ---------- Puntos que viajan, por ejemplo de cada cuna al computador ---------- */
  const caminos = recorridos.map(({ desde, hacia, alto }) => {
    const a = vector(desde), b = vector(hacia), medio = a.clone().lerp(b, .5).setY(alto);
    return new THREE.QuadraticBezierCurve3(a, medio, b);
  });
  const bolita = new THREE.SphereGeometry(.03, 16, 12), azul = new THREE.MeshBasicMaterial({ color: '#0d6a89' });
  const puntos = caminos.flatMap(camino => Array.from({ length: PUNTOS_POR_RECORRIDO }, (_, n) => ({ camino, n, malla: new THREE.Mesh(bolita, azul) })));
  puntos.forEach(p => escena.add(p.malla));
  function moverPuntos(segundo) {
    for (const { camino, n, malla } of puntos) {
      const t = (segundo / 3.2 + n / PUNTOS_POR_RECORRIDO) % 1;
      camino.getPoint(t, malla.position);
      malla.scale.setScalar(Math.max(1e-4, tamanoPuntos * Math.min(1, 8 * Math.min(t, 1 - t))));   // aparecen y desaparecen en las puntas
    }
  }
  moverPuntos(.3);

  contenedor.replaceChildren(renderer.domElement);
  new ResizeObserver(encuadrar).observe(contenedor);
  if (vistas) irA(primera);
  encuadrar();

  // Mover el modelo con el dedo no debe cambiar de diapositiva
  for (const evento of ['touchstart', 'touchend']) renderer.domElement.addEventListener(evento, e => e.stopPropagation(), { passive: true });

  /* ---------- Animación propia del modelo, si la trae ---------- */
  const mezclador = animaciones.length ? new THREE.AnimationMixer(modelo) : null;
  animaciones.forEach(a => mezclador.clipAction(a).play());

  const tiempo = new THREE.Timer();
  return {
    irA,
    iniciar() {
      renderer.setAnimationLoop(ms => {
        tiempo.update(ms);
        const paso = Math.min(tiempo.getDelta(), .1);
        mezclador?.update(paso);
        tamanoPuntos += Math.sign(conPuntos - tamanoPuntos) * Math.min(paso * 2, Math.abs(conPuntos - tamanoPuntos));
        if (puntos.length) moverPuntos(ms / 1000);
        if (viaje) return viajar(paso);
        controles.update(paso);
        renderer.render(escena, camara);
      });
    },
    detener() { renderer.setAnimationLoop(null); },
    quieto() { controles.autoRotate = false; }
  };
}

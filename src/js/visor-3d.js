/* ==========================================================================
   VISOR 3D
   Muestra un modelo .glb que gira solo y se puede mover con el mouse o el dedo.
   Centra el modelo y ajusta la cámara a su tamaño, así que no importa en qué
   escala se haya exportado. Si trae animación, la reproduce.

     const visor = await crearVisor(contenedor, 'modelos/sensor.glb');
     visor.iniciar();   // al mostrar la diapositiva
     visor.detener();   // al ocultarla
   ========================================================================== */
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { DRACOLoader } from 'three/addons/loaders/DRACOLoader.js';
import { MeshoptDecoder } from 'three/addons/libs/meshopt_decoder.module.js';

export async function crearVisor(contenedor, ruta) {
  /* ---------- Modelo: acepta .glb normal o comprimido (Draco o Meshopt) ---------- */
  const draco = new DRACOLoader();
  const cargador = new GLTFLoader().setDRACOLoader(draco).setMeshoptDecoder(MeshoptDecoder);
  const { scene: modelo, animations: animaciones } = await cargador.loadAsync(ruta);
  draco.dispose();

  /* ---------- Escena y luz ---------- */
  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
  renderer.toneMapping = THREE.ACESFilmicToneMapping;

  const escena = new THREE.Scene();
  escena.environment = new THREE.PMREMGenerator(renderer).fromScene(new RoomEnvironment(), .04).texture;
  const luz = new THREE.DirectionalLight('#ffffff', 1.6);
  luz.position.set(3, 5, 4);
  escena.add(luz, modelo);

  /* ---------- Centrar el modelo y alejar la cámara lo justo ---------- */
  const caja = new THREE.Box3().setFromObject(modelo);
  modelo.position.sub(caja.getCenter(new THREE.Vector3()));
  const radio = caja.getSize(new THREE.Vector3()).length() / 2;
  const camara = new THREE.PerspectiveCamera(35, 1, radio / 50, radio * 50);

  const controles = new OrbitControls(camara, renderer.domElement);
  Object.assign(controles, { enableDamping: true, enablePan: false, enableZoom: false, autoRotate: true, autoRotateSpeed: 1.6 });

  let encuadrado = false;
  function encuadrar() {
    const ancho = contenedor.clientWidth, alto = contenedor.clientHeight;
    if (!ancho || !alto) return;
    renderer.setSize(ancho, alto, false);
    camara.aspect = ancho / alto;
    camara.updateProjectionMatrix();
    const medioAngulo = Math.atan(Math.tan(camara.fov * Math.PI / 360) * Math.min(1, camara.aspect));
    const distancia = radio / Math.sin(medioAngulo);
    if (!encuadrado) camara.position.set(.7, .45, 1);
    camara.position.setLength(distancia);
    encuadrado = true;
    controles.update();
    renderer.render(escena, camara);
  }

  contenedor.replaceChildren(renderer.domElement);
  new ResizeObserver(encuadrar).observe(contenedor);
  encuadrar();

  // Girar el modelo con el dedo no debe cambiar de diapositiva
  for (const evento of ['touchstart', 'touchend']) renderer.domElement.addEventListener(evento, e => e.stopPropagation(), { passive: true });

  /* ---------- Animación propia del modelo, si la trae ---------- */
  const mezclador = animaciones.length ? new THREE.AnimationMixer(modelo) : null;
  animaciones.forEach(a => mezclador.clipAction(a).play());

  const tiempo = new THREE.Timer();
  return {
    iniciar() {
      renderer.setAnimationLoop(ms => {
        tiempo.update(ms);
        const paso = Math.min(tiempo.getDelta(), .1);
        mezclador?.update(paso);
        controles.update(paso);
        renderer.render(escena, camara);
      });
    },
    detener() { renderer.setAnimationLoop(null); },
    quieto() { controles.autoRotate = false; }
  };
}

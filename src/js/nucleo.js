/* ==========================================================================
   NÚCLEO DE LA PRESENTACIÓN
   Arma las diapositivas, el menú y los cambios entre ellas.
   Para editar una diapositiva NO hace falta tocar este archivo:
   cada una vive en su carpeta dentro de diapositivas/.
   ========================================================================== */

import { fuentes } from '../datos/fuentes.js';

export const Danta = {
  diapositivas: [],   // las recibe de src/principal.js
  actual: -1,
  vueltas: 0,         // cada cambio entre día y noche, las agujas del reloj dan una vuelta

  /* ---------- Ayudas que pueden usar todas las diapositivas ---------- */

  porId: id => document.getElementById(id),
  todos: (selector, raiz = document) => [...raiz.querySelectorAll(selector)],

  /** 6.8 -> "6,8" */
  decimal: numero => String(numero).replace('.', ','),

  /** Marca un botón como seleccionado dentro de un grupo */
  seleccionar(botones, elegido) {
    botones.forEach(b => b.setAttribute('aria-pressed', b === elegido));
  },

  /** true si la persona pidió menos movimiento en su equipo */
  sinMovimiento: matchMedia('(prefers-reduced-motion: reduce)').matches,

  /* ---------- Qué puede tener una diapositiva ----------
     export default {
       id:       'mercado',            // único, sin espacios ni tildes
       nombre:   'Mercado',            // lo que se lee en el menú
       fondo:    'claro',              // 'sala', 'noche', 'claro' o 'azul'
       fuente:   'camas',              // opcional: clave de datos/fuentes.js, o varias: ['a', 'b']
       ajustar:  true,                 // opcional: false si llena la pantalla sola
       html:     `...`,
       iniciar(seccion) {},            // opcional: una vez, al cargar
       alEntrar(seccion) {},           // opcional: cada vez que se muestra
       alSalir(seccion) {}             // opcional: cada vez que se oculta
     };                                                                         */

  /* ---------- Cambiar de diapositiva ---------- */
  ir(numero) {
    const destino = Math.max(0, Math.min(this.diapositivas.length - 1, numero));
    if (destino === this.actual) return;

    const anterior = this.diapositivas[this.actual];
    const nueva = this.diapositivas[destino];
    this.actual = destino;

    this.diapositivas.forEach(d => {
      d.seccion.classList.toggle('activa', d === nueva);
      d.seccion.inert = d !== nueva;
    });
    document.body.className = `en-${nueva.id} fondo-${nueva.fondo} desde-${anterior?.fondo}`;
    const estilo = document.documentElement.style;
    estilo.setProperty('--noche-activa', nueva.fondo === 'sala' ? 0 : 1);
    if (anterior && (nueva.fondo === 'sala') !== (anterior.fondo === 'sala')) this.vueltas++;
    estilo.setProperty('--vueltas', this.vueltas);

    this.porId('seccion-actual').textContent = nueva.nombre;
    this.todos('#menu button').forEach((b, n) => n === destino ? b.setAttribute('aria-current', 'true') : b.removeAttribute('aria-current'));
    this.todos('#marcas i').forEach((m, n) => m.classList.toggle('actual', n === destino));
    this.porId('anterior').disabled = destino === 0;
    this.porId('siguiente').disabled = destino === this.diapositivas.length - 1;

    try { history.replaceState(null, '', '#' + nueva.id); } catch { /* sin historial no pasa nada */ }

    anterior?.alSalir?.(anterior.seccion);
    nueva.alEntrar?.(nueva.seccion);
  },

  /* ---------- Que todo quepa sin desplazarse ----------
     Agranda el contenido en pantallas grandes y lo reduce si falta alto.
     Solo si aún así no cabe (celulares muy pequeños) permite desplazar.        */
  ajustarTamano() {
    for (const { seccion, ajustar } of this.diapositivas) {
      if (!ajustar) continue;
      const contenido = seccion.querySelector('.contenido');
      contenido.style.zoom = 1;
      seccion.style.overflowY = 'hidden';

      const disponible = seccion.clientHeight;
      const necesario = contenido.offsetHeight;
      const escala = disponible / necesario - .005;

      if (necesario > disponible) {
        // Al reducir, los dibujos ganan ancho y crecen; por eso se vuelve a medir
        let zoom = Math.max(.68, escala);
        contenido.style.zoom = zoom;
        while (seccion.scrollHeight > disponible && zoom > .68) contenido.style.zoom = zoom -= .02;
        if (seccion.scrollHeight > disponible) seccion.style.overflowY = 'auto';
      } else {
        const crecer = Math.min(1.6, innerWidth / 1360, escala);
        if (crecer > 1.03) contenido.style.zoom = crecer;
      }
    }
  },

  /* ---------- Ventana con la cita ---------- */
  mostrarFuente(clave) {
    this.porId('citas').innerHTML = [clave].flat().map(c => fuentes[c]).map(fuente => `
      <div class="cita-fuente">
        <h2>${fuente.titulo}</h2>
        <p>${fuente.cita}</p>
        <a class="boton" href="${fuente.enlace}" target="_blank" rel="noopener">Abrir el documento <svg class="flecha" role="img" aria-label="(se abre en otra pestaña)"><use href="#flecha-afuera"/></svg></a>
      </div>`).join('');
    this.porId('ventana-fuente').showModal();
  },

  /* ---------- Arranque: lo llama src/principal.js ---------- */
  iniciar(diapositivas) {
    this.diapositivas = diapositivas.map(d => ({ fondo: 'claro', ajustar: true, ...d }));
    const marco = this.porId('diapositivas');

    for (const d of this.diapositivas) {
      d.seccion = document.createElement('section');
      d.seccion.id = d.id;
      d.seccion.className = 'diapositiva';
      d.seccion.setAttribute('aria-label', d.nombre);
      d.seccion.innerHTML = `<div class="contenido">${d.html}${d.fuente ? '<button class="enlace ver-fuente">Fuente</button>' : ''}</div>`;
      marco.append(d.seccion);
      d.seccion.querySelector('.ver-fuente')?.addEventListener('click', () => this.mostrarFuente(d.fuente));
    }
    this.porId('menu').innerHTML = this.diapositivas.map((d, n) => `<button><span>${n + 1}</span>${d.nombre}</button>`).join('');
    this.porId('marcas').innerHTML = this.diapositivas.map(() => '<i></i>').join('');

    this.diapositivas.forEach(d => d.iniciar?.(d.seccion));
    this.conectarNavegacion(marco);
    this.conectarVentana();

    new ResizeObserver(() => this.ajustarTamano()).observe(marco);
    document.fonts?.ready.then(() => this.ajustarTamano());

    const segunDireccion = () => Math.max(0, this.diapositivas.findIndex(d => '#' + d.id === location.hash));
    addEventListener('hashchange', () => this.ir(segunDireccion()));
    this.ir(segunDireccion());
  },

  conectarNavegacion(marco) {
    const { porId, todos } = this;
    const menu = porId('menu'), abrir = porId('abrir-menu');
    const mostrarMenu = abierto => {
      menu.classList.toggle('abierto', abierto);
      abrir.setAttribute('aria-expanded', abierto);
      if (abierto) menu.querySelector('[aria-current]')?.scrollIntoView({ block: 'center' });   // empieza en la sección actual
    };

    porId('anterior').onclick = () => this.ir(this.actual - 1);
    porId('siguiente').onclick = () => this.ir(this.actual + 1);
    porId('marca').onclick = () => this.ir(0);
    abrir.onclick = () => mostrarMenu(!menu.classList.contains('abierto'));
    todos('#menu button').forEach((b, n) => b.onclick = () => { mostrarMenu(false); this.ir(n); });
    addEventListener('pointerdown', e => { if (!e.target.closest('.selector')) mostrarMenu(false); });

    // Teclado: flechas, RePág, AvPág, Inicio y Fin. También sirven los controles de presentación
    addEventListener('keydown', e => {
      if (porId('ventana-fuente').open || e.altKey || e.ctrlKey || e.metaKey || e.target.matches('input, select, textarea')) return;
      if (e.key === 'Escape') return mostrarMenu(false);
      const destino = {
        ArrowRight: this.actual + 1, PageDown: this.actual + 1,
        ArrowLeft: this.actual - 1, PageUp: this.actual - 1,
        Home: 0, End: this.diapositivas.length - 1
      }[e.key];
      if (destino !== undefined) { e.preventDefault(); this.ir(destino); }
    });

    // Celular: deslizar el dedo hacia los lados
    let x = 0, y = 0;
    marco.addEventListener('touchstart', e => { x = e.touches[0].clientX; y = e.touches[0].clientY; }, { passive: true });
    marco.addEventListener('touchend', e => {
      const dx = e.changedTouches[0].clientX - x, dy = e.changedTouches[0].clientY - y;
      if (Math.abs(dx) > 50 && Math.abs(dx) > 1.5 * Math.abs(dy)) this.ir(this.actual + (dx < 0 ? 1 : -1));
    }, { passive: true });
  },

  conectarVentana() {
    const ventana = this.porId('ventana-fuente');
    ventana.querySelector('.cerrar').onclick = () => ventana.close();
    ventana.onclick = e => { if (e.target === ventana) ventana.close(); };
  }
};

/* ==========================================================================
   DIAPOSITIVA 2: PROBLEMA
   Suena una alarma y la enfermera pasa cuna por cuna hasta llegar. Antes de
   que llegue ya suena otra. Al tocar una cuna, suena la suya.
   ========================================================================== */
{
  const { porId, todos, decimal, sinMovimiento } = Danta;

  /* ---------- Lo que se puede cambiar ---------- */
  const BEBES_POR_ENFERMERA = 6.8;     // fuente: 'enfermeras'
  const SEGUNDOS_POR_CUNA = 1.5;       // qué tan rápido avanza la enfermera

  const CUNAS = Math.ceil(BEBES_POR_ENFERMERA);
  const ULTIMA = CUNAS - 1;

  const cuna = n => `
<button class="${n === ULTIMA ? 'parcial' : ''}" aria-label="Hacer sonar la alarma de la cuna ${n + 1}">
  <svg class="campana" viewBox="0 0 100 100" aria-hidden="true"><g fill="currentColor"><path d="M50 16Q72 18 73 44V60L82 72H18L27 60V44Q28 18 50 16Z"/><circle cx="50" cy="14" r="5"/><path d="M40 77H60Q59 87 50 87Q41 87 40 77Z"/></g><path class="eco" d="M12 28Q3 42 9 58M88 28Q97 42 91 58" fill="none" stroke="currentColor" stroke-width="6" stroke-linecap="round"/></svg>
  <svg class="cama" viewBox="0 0 100 120" aria-hidden="true"><g fill="currentColor"><path opacity=".25" d="M6 30H94L88 65Q87 72 80 72H20Q13 72 12 65Z"/><rect opacity=".65" x="15" y="61" width="70" height="8" rx="4"/><g class="bebe"><path d="M43 60Q44 42 64 43Q84 45 84 60Z"/><circle cx="30" cy="48" r="13"/><g class="cara duerme"><path d="M22 47q2.500 2.500 5 0M32 47q2.500 2.500 5 0M28 54q2 1.500 4 0"/></g><g class="llora"><g class="cara"><path d="M21 43l5 2.500-5 2M39 43l-5 2.500 5 2"/></g><ellipse cx="30" cy="54" rx="4.500" ry="5" fill="var(--noche)"/></g></g><rect x="3" y="25" width="94" height="6" rx="3"/><rect x="24" y="72" width="5" height="38"/><rect x="71" y="72" width="5" height="38"/><rect x="18" y="91" width="64" height="6" rx="3"/><circle cx="26.500" cy="113" r="5.500"/><circle cx="73.500" cy="113" r="5.500"/></g></svg>
</button>`;

  /* ---------- Estado: dónde está ella y qué alarmas suenan (la primera es la que atiende) ---------- */
  let enfermera = 1;
  let alarmas = [5];

  function mostrar() {
    porId('enfermera-zona').style.transform = `translateX(${enfermera * 100}%)`;
    todos('.cunas button').forEach((b, n) => {
      b.classList.toggle('atendida', n === enfermera);
      b.classList.toggle('con-alarma', n !== enfermera && alarmas.includes(n));
    });
    todos('.regla span').forEach((s, n) => s.classList.toggle('atendida', n === enfermera && n !== ULTIMA));
  }

  function avanzar() {
    const destino = alarmas[0];

    if (enfermera === destino) {
      // Llegó: esa alarma se apaga y pasa a la siguiente
      alarmas.shift();
      if (!alarmas.length) alarmas.push(enfermera > 3 ? 0 : ULTIMA);
    } else {
      enfermera += Math.sign(destino - enfermera);
      alarmas = alarmas.filter(n => n !== enfermera || n === destino);

      // A un paso de llegar, suena otra en el extremo contrario
      const alLado = Math.abs(destino - enfermera) === 1;
      if (alLado && alarmas.length < 2) {
        const alAzar = Math.floor(Math.random() * 2);
        alarmas.push(destino > 3 ? alAzar : ULTIMA - alAzar);
      }

      const zona = porId('enfermera-zona');
      zona.classList.remove('camina');
      void zona.offsetWidth;             // reinicia la animación del paso
      zona.classList.add('camina');
    }
    mostrar();
  }

  let reloj;

  Danta.diapositiva({
    id: 'problema',
    nombre: 'Problema',
    fondo: 'noche',
    fuente: 'enfermeras',

    html: `
  <h2>En cuidado intermedio había una enfermera por cada ${decimal(BEBES_POR_ENFERMERA)} recién nacidos</h2>

  <div class="cunas-zona">
    <div id="enfermera-zona" aria-hidden="true"><svg><use href="#enfermera"/></svg></div>
    <div class="cunas">${Array.from({ length: CUNAS }, (_, n) => cuna(n)).join('')}</div>
  </div>

  <div class="regla">
    ${Array.from({ length: ULTIMA }, (_, n) => `<span>${n + 1}</span>`).join('')}
    <span class="total">${decimal(BEBES_POR_ENFERMERA)}<small>en promedio</small></span>
  </div>
`,

    iniciar() {
      todos('.cunas button').forEach((boton, n) => boton.onclick = () => {
        if (n === enfermera) return;
        alarmas = [n, ...alarmas.filter(otra => otra !== n)].slice(0, 2);
        mostrar();
      });
      mostrar();
    },
    alEntrar() {
      if (!sinMovimiento) reloj = setInterval(() => { if (!document.hidden) avanzar(); }, SEGUNDOS_POR_CUNA * 1000);
    },
    alSalir() { clearInterval(reloj); }
  });
}

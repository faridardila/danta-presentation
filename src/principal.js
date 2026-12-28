/* ==========================================================================
   PUNTO DE ENTRADA
   El orden de la lista es el orden de la presentación. Para quitar una
   diapositiva, borra o comenta su nombre en la lista.
   ========================================================================== */

import './css/base.css';
import './css/estructura.css';
import './js/iconos.js';
import { Danta } from './js/nucleo.js';

import portada from './diapositivas/00-portada/portada.js';
import problema from './diapositivas/01-problema/problema.js';
import danta from './diapositivas/02-danta/danta.js';
import equipo from './diapositivas/03-equipo/equipo.js';
import comoFunciona from './diapositivas/04-como-funciona/como-funciona.js';
import mercado from './diapositivas/05-mercado/mercado.js';
import comunidad from './diapositivas/06-comunidad/comunidad.js';
import territorios from './diapositivas/07-territorios/territorios.js';
import prototipo from './diapositivas/08-prototipo/prototipo.js';
import porQueIa from './diapositivas/09-por-que-ia/por-que-ia.js';
import traccion from './diapositivas/10-traccion/traccion.js';
import viabilidad from './diapositivas/11-viabilidad/viabilidad.js';
import cierre from './diapositivas/12-cierre/cierre.js';
import fuentes from './diapositivas/99-fuentes/fuentes.js';
// Guía de colores y letras, solo para el equipo
// import guiaVisual from './diapositivas/_guia-visual/guia-visual.js';

Danta.iniciar([
  portada,
  problema,
  danta,
  equipo,
  comoFunciona,
  mercado,
  comunidad,
  territorios,
  prototipo,
  porQueIa,
  traccion,
  viabilidad,
  cierre,
  fuentes,
  // guiaVisual
]);

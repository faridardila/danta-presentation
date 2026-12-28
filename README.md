# Danta

Presentación web de **Danta**, una cuna inteligente en desarrollo que busca medir la respiración y el ritmo cardíaco del recién nacido sin tocarlo.

Autor: **Deivid Farid Ardila Herrera** ([@faridardila](https://github.com/faridardila)), equipo Danta, Universidad Nacional de Colombia. GSSC 2027.

## Ver la presentación en tu computador

Necesitas [Node.js](https://nodejs.org) 22 o superior (versión LTS).

```bash
npm install     # solo la primera vez
npm run dev     # abre la presentación y se actualiza al guardar
```

Para revisar la versión final, tal como se publica:

```bash
npm run build
npm run preview
```

| Para | Usa |
|---|---|
| Avanzar o retroceder | Flechas del teclado, control de presentación o los botones de abajo |
| Ir a una sección | El selector de abajo a la izquierda |
| Pantalla completa | F11 |
| Abrir directo en una sección | Agrega su id a la dirección: `#mercado` |

## Dónde está cada cosa

```
index.html               Sala de fondo, menú y botones
src/
  principal.js           Lista y orden de las diapositivas
  diapositivas/          Una carpeta por diapositiva, con su .js y su .css
  datos/fuentes.js       Todas las fuentes, con su enlace y sus límites
  css/base.css           Colores y letras de toda la presentación
  css/estructura.css     Fondo, encabezado, pie y cambio entre diapositivas
  js/nucleo.js           Hace funcionar la presentación (casi nunca se toca)
  js/dibujos.js          Dibujo grande de la cuna, usado en varias diapositivas
  js/visor-3d.js         Muestra modelos .glb con Three.js
  js/archivos.js         Detecta los videos, modelos e imágenes de public/
  js/senales.js          Líneas animadas de respiración y ritmo cardíaco
  js/iconos.js           Dibujos pequeños: logo, cuna y enfermera
  letras/                Tipografías, guardadas aquí para no depender de internet
public/                  Videos, modelos y fotos (ver la tabla de abajo)
```

## Qué falta y dónde va

| Falta | Diapositiva | Carpeta |
|---|---|---|
| Animación de la sala de neonatos | Cómo funciona | `public/video/` o `public/modelos/`, según el formato |
| Video o animación del sensor | Prototipo, Sensor | `public/video/` o `public/modelos/`, según el formato |
| Captura de la plataforma, con datos simulados | Prototipo, Plataforma | `public/img/prototipo/plataforma.png` |
| Fotos verticales del equipo | Equipo | `public/img/equipo/`: `daniel.jpg`, `diego.jpg`, `oscar.jpg`, `farid.jpg` |

El formato de la sala y del sensor **no está decidido**. Por ahora, estos nombres aparecen solos en su diapositiva: `video/sala.mp4`, `video/sensor.mp4` y `modelos/sensor.glb`. Para usar otro formato hay que ajustar el código de esa diapositiva.

Con `npm run dev`, una nota amarilla recuerda qué falta en cada diapositiva.

## Tipografías

Quicksand, Figtree y Atkinson Hyperlegible Next, con licencia abierta SIL OFL (ver `src/letras/`).

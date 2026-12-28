# Danta

Presentación web de **Danta**, un accesorio en desarrollo que vuelve inteligente la cuna: busca medir la respiración y el ritmo cardíaco del recién nacido sin tocarlo.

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
| Avanzar o retroceder | Flechas del teclado, control de presentación o las flechas de abajo |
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

## Modelos, fotos y capturas

| Archivo | Diapositiva | Estado |
|---|---|---|
| `public/modelos/sala.glb` | Cómo funciona | Listo |
| `public/modelos/sensor.glb` | Prototipo, Sensor | Listo |
| `public/video/sensor.mp4`: el sensor real funcionando | Prototipo, Sensor | Falta |
| `public/img/prototipo/plataforma-1.png`, `-2` y `-3` | Prototipo, Plataforma | Listas, redibujadas de las capturas. Mejor reemplazarlas por las originales |
| `public/img/plataforma/antes.png` y `despues.png` | Tracción | Listas, en baja resolución. Reemplazar por las originales |
| `public/img/equipo/`: una foto por integrante | Equipo | Listas |

Con estos nombres exactos, cada archivo aparece solo en su diapositiva. Cada carpeta tiene un `LEEME.txt` con el formato y el tamaño recomendados.

## Mapa

El mapa de Colombia se adaptó de [@svg-maps/colombia](https://www.npmjs.com/package/@svg-maps/colombia), basado en [MapSVG](https://mapsvg.com), con licencia CC BY 4.0.

## Tipografías

Quicksand, Figtree y Atkinson Hyperlegible Next, con licencia abierta SIL OFL (ver `src/letras/`).

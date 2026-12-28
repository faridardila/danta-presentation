# Danta

Presentación web de **Danta**, una cuna inteligente en desarrollo que busca medir la respiración y el ritmo cardíaco del recién nacido sin tocarlo.

Autor: **Deivid Farid Ardila Herrera** ([@faridardila](https://github.com/faridardila)), equipo Danta, Universidad Nacional de Colombia. GSSC 2027.

## Ver la presentación

Abre `index.html` con doble clic. No hay que instalar nada y funciona sin internet.

| Para | Usa |
|---|---|
| Avanzar o retroceder | Flechas del teclado, control de presentación o los botones de abajo |
| Ir a una sección | El selector de abajo a la izquierda |
| Pantalla completa | F11 |
| Abrir directo en una sección | Agrega su id a la dirección: `index.html#mercado` |

## Dónde está cada cosa

```
index.html            Orden de las diapositivas, sala de fondo y botones
css/base.css          Colores y letras de toda la presentación
css/estructura.css    Fondo, encabezado, pie y cambio entre diapositivas
datos/fuentes.js      Todas las fuentes, con su enlace y sus límites
diapositivas/         Una carpeta por diapositiva, con su .js y su .css
js/nucleo.js          Hace funcionar la presentación (casi nunca se toca)
js/iconos.js          Dibujos reutilizables: logo, cuna y enfermera
img/                  Fotos y capturas
modelos/              Modelos 3D (.glb)
letras/               Tipografías, guardadas aquí para no depender de internet
```

## Cambios frecuentes

**Cambiar un texto.** Abre el `.js` de esa diapositiva y edita lo que está dentro de `html`.

**Cambiar una cifra.** Está al comienzo del `.js` de la diapositiva. Los totales y porcentajes se calculan solos. Si cambia la fuente, actualiza también `datos/fuentes.js`.

**Cambiar un color o una letra.** Edita `css/base.css`. El color de acento (`--acento`) se reserva para lo que pide atención.

**Cambiar el orden o quitar una diapositiva.** Mueve o borra su línea `<script>` en `index.html`.

**Crear una diapositiva.**

1. Copia `diapositivas/_plantilla` y ponle nombre, por ejemplo `diapositivas/04-equipo`.
2. Cambia el nombre de sus archivos a `equipo.js` y `equipo.css`.
3. Cambia el `id` en los dos archivos.
4. Agrega en `index.html` la línea del `.css` (arriba) y la del `.js` (abajo).

**Probar colores y letras.** Quita el comentario de las dos líneas de `_guia-visual` en `index.html`. Vuelve a ponerlo antes de subir los cambios.

## Trabajar en equipo

Cada quien trabaja en la carpeta de su diapositiva y en su propia rama:

```bash
git switch main && git pull
git switch -c equipo            # nombre de lo que vas a cambiar
# ... haces los cambios y los revisas en el navegador ...
git add .
git commit -m "Agrega la diapositiva del equipo"
git push -u origin equipo
```

Después abre un *pull request* en GitHub. Al unirlo a `main`, la página se actualiza sola en uno o dos minutos.

## Publicar con GitHub Pages

Se configura una sola vez: **Settings > Pages > Deploy from a branch > `main` / `(root)`**.

## Antes de subir algo

Este repositorio y la página son públicos.

- No subas datos, fotos ni videos de bebés o pacientes.
- No nombres hospitales ni personas sin su permiso.
- No subas los PDF de los estudios: basta con el enlace en `datos/fuentes.js`.
- Toda cifra necesita su fuente. Lo que no sea un dato real lleva rótulo: `<span class="rotulo">Datos simulados</span>`.
- Modelos 3D: solo `.glb` comprimido, idealmente de menos de 10 MB. No uses Git LFS, porque GitHub Pages no lo admite.
- Fotos: `.jpg` o `.webp` de menos de 500 KB.

Los modelos 3D no cargan al abrir `index.html` con doble clic, por seguridad del navegador. Para verlos, usa la extensión *Live Server* de VS Code o ejecuta `python -m http.server` en esta carpeta.

## Tipografías

Quicksand, Figtree y Atkinson Hyperlegible Next, con licencia abierta SIL OFL (ver `letras/`).

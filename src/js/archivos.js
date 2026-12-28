/* ==========================================================================
   VIDEOS, MODELOS E IMÁGENES QUE SE AGREGAN EN public/
   ========================================================================== */

/** true si el archivo ya está en la carpeta public/ */
export async function existe(ruta) {
  try {
    const r = await fetch(ruta, { method: 'HEAD' });
    // Si falta, Vite responde con la página principal en vez de un error
    return r.ok && !(r.headers.get('content-type') || '').includes('text/html');
  } catch {
    return false;
  }
}

/** Crea un video sin sonido, listo para reproducirse solo */
export function crearVideo(ruta, { repetir }) {
  const video = document.createElement('video');
  Object.assign(video, { src: ruta, muted: true, playsInline: true, preload: 'auto', loop: repetir });
  return video;
}

/** Nota que dice qué falta. Solo se ve con npm run dev, nunca en la página publicada */
export const nota = texto => import.meta.env.DEV ? `<span class="falta">${texto}</span>` : '';

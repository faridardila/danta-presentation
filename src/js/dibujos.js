/* ==========================================================================
   DIBUJOS GRANDES QUE USAN VARIAS DIAPOSITIVAS
   Se insertan dentro de un <svg>. Por ejemplo:
     `<svg viewBox="0 0 460 500">${dibujos.cuna}</svg>`
   Cambiando el viewBox se puede mostrar solo una parte.
   ========================================================================== */

/* Accesorio de Danta: prensa, brazo, caja y cabezal con el sensor. Va sujeto al
   borde de la cuna, que está en y = 205 */
const accesorio = `
    <path d="M412 238Q424 238 424 246" fill="none" stroke="#c4dfe9" stroke-width="5"/>
    <rect x="408" y="244" width="40" height="46" rx="7" fill="#fff"/><path d="M408 278H448V283Q448 290 441 290H415Q408 290 408 283Z" fill="#c4dfe9"/><path d="M417 256h22M417 265h22" stroke="#2b86a5" stroke-width="4" stroke-linecap="round"/>
    <path d="M396 176L322 72" stroke="#c4dfe9" stroke-width="18" stroke-linecap="round"/><path d="M394 178L320 74" stroke="#fff" stroke-width="10" stroke-linecap="round"/>
    <path d="M284 69H318" stroke="#fff" stroke-width="16" stroke-linecap="round"/>
    <circle cx="320" cy="72" r="14" fill="#8fd3ea"/><circle cx="320" cy="72" r="5" fill="#0a546d"/>
    <path d="M376 186H416V240H400V216H376Z" fill="#8fd3ea" stroke="#8fd3ea" stroke-width="6" stroke-linejoin="round"/><circle cx="396" cy="178" r="14" fill="#8fd3ea"/><circle cx="396" cy="178" r="5" fill="#0a546d"/>
    <g fill="none" stroke="#8fd3ea" stroke-width="6" stroke-linecap="round"><path class="onda" d="M214 116Q240 130 266 116"/><path class="onda" d="M198 140Q240 163 282 140"/><path class="onda" d="M182 166Q240 198 298 166"/></g>
    <rect x="188" y="52" width="104" height="34" rx="17" fill="#fff"/><path d="M190 74H290Q286 86 275 86H205Q194 86 190 74Z" fill="#c4dfe9"/><rect x="214" y="84" width="52" height="11" rx="5.500" fill="#06303f"/>
`;

export const dibujos = {

  /* El accesorio solo. Ocupa de 170 a 460 y de 40 a 300 */
  accesorio,

  /* Cuna común con el accesorio puesto. Ocupa 460 x 500 */
  cuna: `
    <ellipse cx="228" cy="486" rx="190" ry="11" fill="#063c4f"/>
    <rect x="212" y="352" width="34" height="100" fill="#c4dfe9"/><rect x="212" y="352" width="14" height="100" fill="#fff"/>
    <circle cx="122" cy="474" r="13" fill="#06303f"/><circle cx="336" cy="474" r="13" fill="#06303f"/><circle cx="122" cy="474" r="5" fill="#8fd3ea"/><circle cx="336" cy="474" r="5" fill="#8fd3ea"/>
    <path d="M112 446H346Q362 446 362 464H96Q96 446 112 446Z" fill="#fff"/><path d="M96 458H362V464H96Z" fill="#c4dfe9"/>
    <path d="M62 318H396L384 350Q380 360 368 360H90Q78 360 74 350Z" fill="#fff"/><path d="M69 338H389L384 350Q380 360 368 360H90Q78 360 74 350Z" fill="#c4dfe9"/>
    <path d="M38 206H420L398 308Q395 320 382 320H76Q63 320 60 308Z" fill="#fff" fill-opacity=".13"/>
    <rect x="74" y="288" width="310" height="26" rx="11" fill="#dff1f7"/><rect x="74" y="302" width="310" height="12" rx="6" fill="#b5d8e4"/>
    <g class="pecho"><path d="M166 290Q164 244 214 238Q290 228 336 258Q360 274 362 290Z" fill="#fff"/><path d="M214 290Q250 262 361 284L362 290Z" fill="#cfe6ee"/><g stroke="#4fa9c6" stroke-width="7" stroke-linecap="round" fill="none"><path d="M206 254l16-4M238 247l20-2M274 246l18 2M308 254l14 6"/><path d="M196 274l14-5M226 265l18-3M260 262l18 1M294 267l16 4"/></g></g>
    <g transform="translate(138 262) rotate(-74)"><circle r="31" fill="#d49a74"/><circle cx="30" cy="4" r="6.500" fill="#c58a63"/><circle cx="-30" cy="4" r="6.500" fill="#c58a63"/><path d="M-32 -4Q-32 -34 0 -35Q32 -34 32 -4Q0 -17 -32 -4Z" fill="#8fd3ea"/><path d="M-33 -5Q0 -20 33 -5L32 3Q0 -11 -32 3Z" fill="#fff"/><g fill="none" stroke="#5b3320" stroke-width="2.800" stroke-linecap="round"><path d="M-17 7q5 5 10 0M7 7q5 5 10 0M-4 20q4 3 8 0"/></g><circle cx="-18" cy="15" r="4.500" fill="#e07f63" opacity=".45"/><circle cx="18" cy="15" r="4.500" fill="#e07f63" opacity=".45"/></g>
    <path d="M38 206H420L398 308Q395 320 382 320H76Q63 320 60 308Z" fill="none" stroke="#fff" stroke-width="4" stroke-linejoin="round"/><path d="M62 224L76 292M78 224L84 254" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".55"/><rect x="28" y="199" width="402" height="12" rx="6" fill="#fff"/>
    ${accesorio}
  `
};

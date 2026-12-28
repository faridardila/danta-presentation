/* ==========================================================================
   FUENTES DE TODOS LOS DATOS
   Cada cifra que aparezca en la presentación debe tener su fuente aquí.
   La clave (por ejemplo 'camas') se usa en la diapositiva: fuente: 'camas'

     nombre    cómo aparece en la lista
     titulo    título original del documento
     cita      autores, revista y año
     dato      qué dice, con la cifra exacta
     enlace    dirección del documento

   Notas para el equipo, no se muestran en la presentación:
     donde     página o tabla para comprobarlo
     limites   qué NO se puede afirmar con ese dato
     revisado  'Documento completo', 'Tabla original', 'Solo el resumen'...
   ========================================================================== */

export const fuentes = {
  'enfermeras': {
    nombre: 'Enfermeras por recién nacido',
    titulo: 'Panorama general de la relación enfermera-paciente en algunas unidades de cuidado intensivo en Bogotá',
    cita: 'Achury Saldaña DM, Achury Beltrán LF, Díaz Álvarez JC, et al. Investigación en Enfermería: Imagen y Desarrollo. 2014;16(1):73-85.',
    dato: '6,1 bebés por enfermera profesional en cuidado intensivo neonatal y 6,8 en intermedio. Recomienda una por cada dos bebés en incubadora.',
    donde: 'Tabla 1, página 79. La recomendación está en la discusión.',
    limites: 'Encuesta a 19 instituciones, publicada en 2014. El dato neonatal sale de 7 unidades intensivas y 5 intermedias. Además hay auxiliares de enfermería.',
    revisado: 'Documento completo',
    enlace: 'https://doi.org/10.11144/Javeriana.IE16-1.pgre'
  },

  'camas': {
    nombre: 'Camas neonatales en Bogotá',
    titulo: 'Diagnóstico de prestación de servicios de salud, Bogotá 2024',
    cita: 'Secretaría Distrital de Salud de Bogotá. Datos del registro oficial de prestadores (REPS) al 31 de diciembre de 2024.',
    dato: '911 camas, cunas e incubadoras neonatales habilitadas en Bogotá.',
    donde: 'Tabla 72, página 119 del PDF. Los totales por nivel son sumas nuestras: por ejemplo, 48 + 6 + 280 = 334.',
    limites: 'Cuenta lugares habilitados, no bebés atendidos.',
    revisado: 'Tabla original',
    enlace: 'https://www.saludcapital.gov.co/DDS/Of_serv_S/Dx_prestaciones_2024.pdf'
  },

  'alarmas': {
    nombre: 'Alarmas en cuidado intensivo',
    titulo: 'Epidemiology of patient monitoring alarms in the neonatal intensive care unit',
    cita: 'Li T, et al. 2018. PMID 29740183.',
    dato: 'Mediana de 136 alarmas por bebé al día. Más del 99 % de las alarmas críticas de arritmia revisadas eran falsas.',
    donde: 'Resumen, sección de resultados.',
    limites: 'Una sola unidad. El 99 % no aplica a todas las alarmas, solo a las críticas de arritmia.',
    revisado: 'Solo el resumen',
    enlace: 'https://pubmed.ncbi.nlm.nih.gov/29740183/'
  },

  'filtros-alarmas': {
    nombre: 'Filtros para reducir alarmas',
    titulo: 'The physiological effects of an adjusted alarm architecture on a neonatal intensive care unit',
    cita: 'Kalden M, et al. Acta Paediatrica. 2025;114(8):1910-1917.',
    dato: 'Filtrar y retrasar avisos redujo las alarmas en 84 %, sin diferencias significativas en eventos críticos.',
    donde: 'Resumen, sección de resultados.',
    limites: 'La mejora vino de filtros y dispositivos de mano. El estudio no la atribuye a inteligencia artificial.',
    revisado: 'Solo el resumen',
    enlace: 'https://pubmed.ncbi.nlm.nih.gov/40047055'
  },

  'fatiga-alarmas': {
    nombre: 'Manejo de la fatiga por alarmas',
    titulo: 'The alarm fatigue challenge in the neonatal intensive care unit: a “before” and “after” study',
    cita: 'American Journal of Perinatology. PMID 37339673.',
    dato: 'Las alarmas verdaderas pasaron de 31 % a 57 % y la respuesta mediana bajó de 35 a 12 segundos.',
    donde: 'Resumen, sección de resultados.',
    limites: 'La mejora vino de un programa de manejo de alarmas.',
    revisado: 'Solo el resumen',
    enlace: 'https://pubmed.ncbi.nlm.nih.gov/37339673/'
  },

  'prematuros': {
    nombre: 'Nacimientos prematuros',
    titulo: 'Memoria justificativa sobre recién nacidos prematuros y con bajo peso',
    cita: 'Ministerio de Salud y Protección Social de Colombia, proyecto de resolución.',
    dato: '47.621 nacimientos prematuros o con bajo peso en 2025, cerca del 11 % del total.',
    donde: 'Diagnóstico de la situación.',
    limites: 'El dato une las dos condiciones y no las separa.',
    revisado: 'Solo un extracto',
    enlace: 'https://www.minsalud.gov.co/Normativa/anexosproyectos/Memoria%20Justificativa%20Proyecto%20de%20Resolucio%CC%81n%20RNPT_BPN_220726.pdf'
  },

  'uci-neonatal': {
    nombre: 'Departamentos sin UCI neonatal',
    titulo: 'Boletín de acceso y oportunidad N.° 6',
    cita: 'Centro de pensamiento Así Vamos en Salud, 2025. Resumen publicado por Consultorsalud.',
    dato: 'Amazonas, Chocó, Guainía, Guaviare, Vaupés y Vichada no tienen cuidado intensivo neonatal.',
    donde: 'Lista de reducciones en servicios esenciales.',
    limites: 'Se leyó el resumen en Consultorsalud, Portafolio y Blu Radio, no el boletín. Habla solo de cuidado intensivo: puede haber básico o intermedio.',
    revisado: 'Solo el resumen en prensa',
    enlace: 'https://consultorsalud.com/acceso-a-la-salud-enfrenta-su-peor-crisis/'
  },

  'medicos-territorio': {
    nombre: 'Médicos por departamento',
    titulo: 'Análisis de Situación de Salud, Colombia 2024',
    cita: 'Ministerio de Salud y Protección Social.',
    dato: 'En 2023 había 25,4 médicos por cada 10.000 habitantes en el país, 5,6 en Chocó y 5,56 en Vaupés.',
    donde: 'Capítulo 3, acceso a servicios de salud, mapa 9.',
    limites: 'Son médicos de todas las áreas, no de neonatología. El guion usa cifras de 2024 (Chocó 0,53 y Vaupés 0,83 por cada 1.000) que no se han podido comprobar.',
    revisado: 'Solo un extracto',
    enlace: 'https://www.minsalud.gov.co/sites/rid/Lists/BibliotecaDigital/RIDE/VS/ED/PSP/asis-colombia-2024.pdf'
  },

  'deficit-enfermeras': {
    nombre: 'Déficit de enfermeras',
    titulo: 'Déficit de enfermeras en Colombia aumenta la sobrecarga del sistema de salud',
    cita: 'Agencia de Noticias UNAL, 13 de mayo de 2026.',
    dato: '14 profesionales de enfermería por cada 10.000 habitantes, frente a 23 recomendados.',
    donde: 'Texto de la nota.',
    limites: 'Es una nota de prensa y no precisa el origen del dato de 14.',
    revisado: 'Solo un extracto',
    enlace: 'https://agenciadenoticias.unal.edu.co/detalle/deficit-de-enfermeras-en-colombia-aumenta-la-sobrecarga-del-sistema-de-salud'
  }
};

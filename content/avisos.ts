import type { AvisoEmergenteData } from '@/components/layout/AvisoEmergente'
import type { Aviso } from '@/lib/types'
import imagenCierre from '@/public/avisos/aviso-oficina-2026-12-12.webp'

/** Banner superior opcional (editable en CMS › Avisos). Vacío = no se muestra. */
export const avisos: Aviso[] = [
  {
    // Cierre de oficina por fiesta de fin de año (indicado por WIPLUS). Se oculta solo al vencer `hasta`.
    id: 'cierre-oficina-2026-12-12',
    texto:
      'El sábado 12 de diciembre no tendremos atención al cliente. Retomamos la atención normal el lunes 14 de diciembre.',
    tono: 'info',
    activo: true,
    desde: '2026-12-11T00:00:00-05:00',
    hasta: '2026-12-13T00:00:00-05:00',
  },
]

/** Aviso a pantalla completa con imagen (una vez por sesión). `null` = no se muestra. */
export const avisoEmergente: AvisoEmergenteData | null = {
  id: 'cierre-oficina-2026-12-12',
  imagen: imagenCierre,
  alt: 'Aviso importante: el sábado 12 de diciembre no tendremos atención al cliente. Retomamos la atención normal el lunes 14 de diciembre. ¡Gracias por su comprensión!',
  desde: '2026-12-11T00:00:00-05:00',
  hasta: '2026-12-13T00:00:00-05:00',
}

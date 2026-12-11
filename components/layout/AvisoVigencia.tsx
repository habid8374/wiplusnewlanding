'use client'

import { useEffect, useState, type ReactNode } from 'react'

/**
 * Oculta el aviso en el navegador cuando pasa su fecha `hasta`, aunque la página venga de caché (ISR).
 * Sin `hasta` no hace nada.
 */
export function AvisoVigencia({ hasta, children }: { hasta?: string | null; children: ReactNode }) {
  const [vencido, setVencido] = useState(false)

  useEffect(() => {
    if (!hasta) return
    const fin = Date.parse(hasta)
    if (Number.isNaN(fin)) return
    const restante = Math.max(0, fin - Date.now())
    // setTimeout admite hasta ~24,8 días; más allá, el ISR ya habrá regenerado la página.
    if (restante > 2_147_000_000) return
    const t = setTimeout(() => setVencido(true), restante)
    return () => clearTimeout(t)
  }, [hasta])

  return vencido ? null : children
}

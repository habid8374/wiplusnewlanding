'use client'

import { X } from 'lucide-react'
import Image, { type StaticImageData } from 'next/image'
import { useEffect, useRef, useState } from 'react'

export type AvisoEmergenteData = {
  /** Cambiarlo hace que el aviso vuelva a salir a quien ya lo cerró. */
  id: string
  imagen: StaticImageData
  alt: string
  desde: string
  hasta: string
}

/**
 * Aviso a pantalla completa (imagen) que sale una vez por sesión mientras esté vigente.
 * Se cierra con la X, la tecla Esc o tocando fuera de la imagen. La vigencia se revisa en el
 * navegador, así que deja de salir a la hora exacta aunque la página venga de caché.
 */
export function AvisoEmergente({ aviso }: { aviso: AvisoEmergenteData }) {
  const dialogo = useRef<HTMLDialogElement>(null)
  const [montado, setMontado] = useState(false)
  const clave = `wiplus-aviso-emergente:${aviso.id}`

  useEffect(() => {
    const ahora = Date.now()
    const desde = Date.parse(aviso.desde)
    const hasta = Date.parse(aviso.hasta)
    if (Number.isNaN(hasta) || ahora >= hasta || (!Number.isNaN(desde) && ahora < desde)) return
    try {
      if (sessionStorage.getItem(clave) === '1') return
    } catch {
      // Almacenamiento bloqueado: se muestra igual.
    }
    const abrir = setTimeout(() => setMontado(true), 700)
    // Si la página queda abierta, se cierra sola al vencer.
    const restante = hasta - ahora
    const vencer =
      restante < 2_147_000_000 ? setTimeout(() => setMontado(false), restante) : undefined
    return () => {
      clearTimeout(abrir)
      clearTimeout(vencer)
    }
  }, [aviso.desde, aviso.hasta, clave])

  useEffect(() => {
    const d = dialogo.current
    if (montado && d && !d.open) d.showModal()
  }, [montado])

  const cerrar = () => {
    dialogo.current?.close()
  }

  if (!montado) return null

  return (
    <dialog
      ref={dialogo}
      aria-label="Aviso importante"
      onClose={() => {
        try {
          sessionStorage.setItem(clave, '1')
        } catch {
          // Sin almacenamiento: solo se cierra en esta vista.
        }
        setMontado(false)
      }}
      onClick={(e) => {
        if (e.target === e.currentTarget) cerrar()
      }}
      className="m-auto max-h-[92dvh] w-[min(30rem,calc(100vw-2rem))] overflow-visible bg-transparent p-0 backdrop:bg-primary-950/75 backdrop:backdrop-blur-sm"
    >
      <div className="relative animate-pop-entra">
        <Image
          src={aviso.imagen}
          alt={aviso.alt}
          sizes="(min-width: 640px) 30rem, 100vw"
          priority
          className="h-auto max-h-[88dvh] w-full rounded-3xl object-contain shadow-2xl"
        />
        <button
          type="button"
          onClick={cerrar}
          autoFocus
          className="absolute -top-3 -right-3 grid size-11 place-items-center rounded-full bg-white text-primary-900 shadow-lg ring-2 ring-primary-600 transition-colors hover:bg-primary-50 focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-accent-400"
        >
          <X className="size-6" aria-hidden />
          <span className="sr-only">Cerrar aviso</span>
        </button>
      </div>
    </dialog>
  )
}

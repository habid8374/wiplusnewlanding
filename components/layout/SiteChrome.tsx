import { ConsentAndAnalytics } from '@/components/analytics/ConsentAndAnalytics'
import { Navidad } from '@/components/navidad/Navidad'
import { JsonLd } from '@/components/seo/JsonLd'
import {
  getAvisoActivo,
  getAvisoEmergente,
  getCobertura,
  getEnlacesInteres,
  getOfertaFlotante,
  getSiteSettings,
} from '@/lib/content'
import { GA_ID } from '@/lib/env'
import { construirMenu } from '@/lib/menu'
import { localBusinessJsonLd, websiteJsonLd } from '@/lib/seo'
import { AnnouncementBar } from './AnnouncementBar'
import { AvisoEmergente } from './AvisoEmergente'
import { FloatingWhatsApp } from './FloatingWhatsApp'
import { Footer } from './Footer'
import { Header } from './Header'
import { OfertaFlotante } from './OfertaFlotante'
import { TopBar } from './TopBar'

/** Estructura común de las páginas públicas (también la usa la página 404). */
export async function SiteChrome({ children }: { children: React.ReactNode }) {
  const [sitio, aviso, oferta, enlaces, municipios] = await Promise.all([
    getSiteSettings(),
    getAvisoActivo(),
    getOfertaFlotante(),
    getEnlacesInteres(),
    getCobertura(),
  ])
  const avisoEmergente = getAvisoEmergente()
  return (
    <>
      <a
        href="#contenido"
        className="sr-only z-[70] rounded-md bg-white px-4 py-2 font-semibold text-primary-900 focus:not-sr-only focus:fixed focus:top-2 focus:left-2"
      >
        Saltar al contenido
      </a>
      <JsonLd data={[localBusinessJsonLd(sitio), websiteJsonLd()]} />
      {/* Saludo de temporada: visible solo con <html data-navidad> (lib/temporada.ts) */}
      <p className="hidden bg-primary-50 px-4 py-2 text-center text-sm font-bold text-primary-900 ring-1 ring-primary-200 navidad:block">
        <span aria-hidden>❄️ </span>¡Felices fiestas! WIPLUS te desea una Feliz Navidad y un
        próspero 2027<span aria-hidden> ❄️</span>
      </p>
      <AnnouncementBar aviso={aviso} />
      <TopBar sitio={sitio} />
      <Header sitio={sitio} menu={construirMenu(municipios)} />
      <main id="contenido" tabIndex={-1} className="outline-none">
        {children}
      </main>
      <Footer sitio={sitio} enlacesInteres={enlaces} />
      {oferta && <OfertaFlotante oferta={oferta} whatsapp={sitio.whatsapp} />}
      <FloatingWhatsApp numero={sitio.whatsapp} numeroEmpresas={sitio.whatsappEmpresas} />
      <ConsentAndAnalytics gaId={GA_ID} />
      <Navidad />
      {avisoEmergente && <AvisoEmergente aviso={avisoEmergente} />}
    </>
  )
}

import { HeadContent, Scripts, createRootRoute } from '@tanstack/react-router'
import '../styles.css'

const siteUrl = 'https://villalespalmiers-grimaud.com/'
const seoImage = `${siteUrl}villa-les-palmiers-og.jpg`
const heroImage = `${siteUrl}villa-les-palmiers-piscine.webp`
const description =
  'Villa contemporaine de luxe avec piscine chauffée à Grimaud, au cœur du Golfe de Saint-Tropez. Séjour privé dans un domaine sécurisé près de Port Grimaud.'

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: 'utf-8' },
      { name: 'viewport', content: 'width=device-width, initial-scale=1' },
      { title: 'Villa Les Palmiers | Villa de Luxe avec Piscine Chauffée à Grimaud' },
      { name: 'description', content: description },
      { name: 'robots', content: 'index, follow, max-image-preview:large' },
      { property: 'og:title', content: 'Villa Les Palmiers | Villa de Luxe avec Piscine Chauffée à Grimaud' },
      { property: 'og:description', content: description },
      { property: 'og:image', content: seoImage },
      { property: 'og:image:width', content: '1200' },
      { property: 'og:image:height', content: '630' },
      { property: 'og:url', content: siteUrl },
      { property: 'og:type', content: 'website' },
      { property: 'og:locale', content: 'fr_FR' },
      { name: 'twitter:card', content: 'summary_large_image' },
      { name: 'twitter:title', content: 'Villa Les Palmiers | Villa de Luxe avec Piscine Chauffée à Grimaud' },
      { name: 'twitter:description', content: description },
      { name: 'twitter:image', content: seoImage },
      { name: 'theme-color', content: '#2A2520' },
    ],
    links: [
      { rel: 'canonical', href: siteUrl },
      { rel: 'icon', href: '/favicon.ico' },
      { rel: 'preload', as: 'image', href: heroImage, type: 'image/webp', fetchPriority: 'high' },
      { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
      {
        rel: 'preconnect',
        href: 'https://fonts.gstatic.com',
        crossOrigin: 'anonymous' as const,
      },
      {
        rel: 'stylesheet',
        href: 'https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,600;1,300;1,400;1,600&family=Jost:wght@300;400;500&display=swap',
      },
    ],
  }),
  shellComponent: RootDocument,
})

function RootDocument({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr">
      <head>
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  )
}
